import clickhouse_connect
from helpers import get_settings
# === Database configuration


settings =get_settings()

HOST= settings.HOST
DATABASE=settings.DATABASE
PORT=settings.PORT
class ClickHouse_data_loader:

    # Connect to ClickHouse server and specify the APARTMENTS database
    client = clickhouse_connect.get_client(host= HOST, database=DATABASE, port=PORT)

    @classmethod
    def insert_spark_df_to_clickhouse(cls, spark_df,batch_id) -> None:
        print(batch_id)
        print(spark_df.count())
        # Convert Spark DataFrame to a list of tuples
        data = [
            (
                row.surface,
                row.pieces_number,
                row.rooms_number,
                row.bathrooms_number,
                row.apartment_status,
                row.age_range,
                row.city,
                row.general_features,
                row.price,
                row.id,
                row.received_date.strftime('%Y-%m-%d')  # Convert to string in 'YYYY-MM-DD' format
            )
            for row in spark_df.collect()
        ]
        print(data)

        # Prepare the data to be inserted as part of the VALUES clause
        values = ', '.join([str(record) for record in data])

        # Define the query to insert data into apartments table using client.command
        query = f'''
        INSERT INTO APARTMENTS.apartments (surface, pieces_number, rooms_number, bathrooms_number, apartment_status, age_range, city, general_feature, price, id, received_date)
        VALUES {values}
        '''
        print(values)
        # Execute the command to insert the data
        cls.client.command(query)

        cls.client.command("OPTIMIZE TABLE APARTMENTS.features_city_count FINAL")

