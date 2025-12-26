

from kafka import KafkaProducer
import time
import random
from apis.api import APIs
import json
from helpers import get_settings
from datetime import datetime


get_setting = get_settings()


# Kafka configuration
bootstrap_servers = ['broker:29092']  # Kafka broker
topic = get_setting.RAW_DATA_TOPIC

# Initialize the Kafka producer
producer = KafkaProducer(
    bootstrap_servers=bootstrap_servers,
    value_serializer=lambda x: json.dumps(x).encode('utf-8', errors='replace')
)

# Function to simulate fetching data from an API

def laptop_producer():
    print("Starting Kafka Producer...")
    try:
        while True:
            # Fetch data from API
            text_data = APIs.get_data()

            print("fetching laptop from api....")

            # store apartment data into hdfs

            file_id = APIs.write_to_hdfs(text_data)

            print(f"apartment {file_id} is stored successfully into hdfs")

            #get json laptop data
            apartment = APIs.get_json_data_by_llm(text_data)

            print(file_id.replace(".txt",""))
            apartment["id"] = file_id.replace(".txt","")

            apartment["received_date"] =datetime.today().strftime('%Y-%m-%d')


            print(f"Produced data ==> {apartment}")

            # Send data to Kafka topic
            producer.send(topic, value=apartment)

            sleep_time = random.randint(5,15)
            # Wait for a while before sending the next batch of data
            time.sleep(sleep_time)

    except KeyboardInterrupt:
        print("Process interrupted by user.")

    finally:
        # Ensure all messages are delivered before exiting
        producer.flush()
        producer.close()
        print("Producer closed.")



if __name__ == "__main__":
    laptop_producer()