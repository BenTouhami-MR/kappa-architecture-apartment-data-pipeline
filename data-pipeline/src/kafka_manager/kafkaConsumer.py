# import sys,os
# sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
#

from kafka import KafkaConsumer
import json
import datetime
from helpers import get_settings


get_setting  = get_settings()


# Kafka configuration
bootstrap_servers = ['broker:29092']  # Kafka broker
topic = get_setting.RAW_DATA_TOPIC

# Initialize the Kafka consumer
consumer = KafkaConsumer(
    topic,
    bootstrap_servers=bootstrap_servers,
    auto_offset_reset='latest',  # Start from the earliest message
    value_deserializer=lambda x: json.loads(x.decode('utf-8', errors='replace'))
)


def laptop_consumer():
    print("Starting Kafka Consumer...")
    try:
        for message in consumer:
            # message.value contains the data from Kafka
            apartment = message.value


            apartment["selected"]=False
            apartment["received_date"] = datetime.date.today()

            print(f"Received: {apartment}")

            # insert_detected_laptops_in_mongo_Atlas(data)

            # insert_detected_laptops_in_mongo_Atlas(laptop)

            # print("------------------data stored successfully into MongoAtlas.------------------")

    except KeyboardInterrupt:
        print("Process interrupted by user.")

    finally:
        # Close the consumer connection
        consumer.close()
        print("Consumer closed.")




if __name__ == "__main__":
    laptop_consumer()