from pyspark.sql import SparkSession
from pyspark.sql.functions import *
from pyspark.sql.types import StructType, StructField, StringType, ArrayType
from .insert_stream_data import ClickHouse_data_loader

spark = SparkSession.builder.master("local[*]")\
    .appName("ProcessAppartmentDataInRealTime") \
    .config("spark.jars.packages", "org.apache.spark:spark-sql-kafka-0-10_2.12:3.4.4") \
    .getOrCreate()



# Kafka settings
kafka_bootstrap_servers = "broker:29092"  # Replace with your Kafka server
kafka_topic = "apartment_raw_data"

# Create DataFrame with Kafka as a streaming source
binary_apartment_event = spark.readStream \
    .format("kafka") \
    .option("kafka.bootstrap.servers", kafka_bootstrap_servers) \
    .option("subscribe", kafka_topic) \
    .option("startingOffsets", "latest") \
    .option("failOnDataLoss", "false") \
    .load()




# Convert the Kafka value to a string
apartment_event = binary_apartment_event.withColumn("value",expr("CAST(value AS STRING)"))
apartment_event = binary_apartment_event.withColumn("value",binary_apartment_event["value"].cast("String"))





# Define the schema
# Define schema for Spark DataFrame
json_schema = StructType([
    StructField("surface", StringType(), True),
    StructField("pieces_number", StringType(), True),
    StructField("rooms_number", StringType(), True),
    StructField("bathrooms_number", StringType(), True),
    StructField("apartment_status", StringType(), True),
    StructField("age_range", StringType(), True),
    StructField("city", StringType(), True),
    StructField("general_features", ArrayType(StringType())),
    StructField("price", StringType(), True),
    StructField("id", StringType(), True),
    StructField("received_date", StringType(), True)
])

streaming_apartment = apartment_event.withColumn("values_json",
              from_json(col("value"), json_schema)).selectExpr("values_json.*")

# Remove non-numeric characters from 'surface' and 'price' columns
transformed_record = (streaming_apartment
                .withColumn("surface", trim(col("surface")))
                .withColumn("surface", regexp_replace(col("surface"), r"[^0-9.]", ""))
                .withColumn("price", when(col("price").endswith("Dhs"), regexp_replace(
                                                "price", r"[^0-9.]", "").cast("double"))
                                            .otherwise(regexp_replace("price", r"[^0-9.]", "").cast("double") * 11))
               )

# Maintain the type of every column
transformed_record = transformed_record.withColumn("surface",col("surface").cast("double"))
transformed_record = transformed_record.withColumn("pieces_number",col("pieces_number").cast("integer"))
transformed_record = transformed_record.withColumn("rooms_number",col("rooms_number").cast("integer"))
transformed_record = transformed_record.withColumn("bathrooms_number",col("bathrooms_number").cast("integer"))

transformed_record = transformed_record.withColumn("received_date", to_date(col("received_date"), 'yyyy-MM-dd'))

apartment_df = transformed_record.withColumn("general_features",explode("general_features"))
def process_steaming_data():
    apartment_df  # Write to the console sink with the specified options
    query = (apartment_df
             .writeStream
             .foreachBatch(ClickHouse_data_loader.insert_spark_df_to_clickhouse)
             .outputMode("append")
             .option("checkpointLocation", "checkpoint_dir_kafka")
             .start())

    # Start the streaming query and wait for it to finish
    query.awaitTermination()

