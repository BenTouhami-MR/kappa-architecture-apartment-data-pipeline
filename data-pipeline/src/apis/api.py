import os
import pandas as pd
import os
import subprocess
from collections import defaultdict
import json,uuid
from helpers import get_settings
import cohere
from hdfs import InsecureClient  
import io


get_settings =get_settings()

# Load environment variables
DATA_SRC = get_settings.DATA_SRC
HDFS_DES_PATH = get_settings.HDFS_DES_PATH
COHERE_API_KEY =get_settings.COHERE_API_KEY







class APIs:

    current_row = 0  # Initialize row index
    co = cohere.Client(api_key=COHERE_API_KEY, log_warning_experimental_features=False)


    @classmethod
    def get_data(cls):

        # Load the data once and initialize the row counter
        df = pd.read_csv(DATA_SRC)
        df.dropna(inplace=True)
        df.drop_duplicates(inplace=True)

        # Check if the row index is within the range of the DataFrame
        if cls.current_row >= len(df):
            print("Reached the end of the data.")
            return None

        # Get the current record
        record = df.iloc[cls.current_row]

        # Construct the data text
        data_text = (f"Surface in m² is {record['surface(m²)']}, "
                     f"number of pieces {record['pieces']}, "
                     f"number of rooms is {record['chambres']}, "
                     f"the state is {record['etat']}, "
                     f"consist of {record['salles de bains']} bathrooms, "
                     f"it is {record['ans']} years old, and located in {record['ville']}. "
                     f"Here are some general features of the apartment: '{record['autre']}'. "
                     f"It costs {record['prix(DHs)']} DHs.")

        # Move to the next row
        cls.current_row += 1

        return data_text


    

    @classmethod
    def write_to_hdfs(cls, data):
        """
        Stocke les données au format Parquet dans HDFS via WebHDFS.
        """
        # 1. Configuration du client HDFS
        url = 'http://localhost:9870' 
        user = 'root'
        client = InsecureClient(url, user=user)

        # 2. Générer un nom de fichier unique avec extension .parquet
        file_id = f'{uuid.uuid4()}.parquet'
        hdfs_path = os.path.join(HDFS_DES_PATH, file_id)

        try:
            # 3. Préparation des données pour Parquet
            # On crée un dictionnaire. Ici 'content' est le nom de la colonne.
            dict_data = {"apartment_info": [data]}
            df = pd.DataFrame(dict_data)

            # 4. Conversion en Parquet en mémoire (BytesIO)
            # Cela évite de créer un fichier physique sur votre disque local
            buffer = io.BytesIO()
            df.to_parquet(buffer, engine='pyarrow', index=False)
            
            # 5. Écriture du flux binaire dans HDFS
            # On récupère la valeur du buffer avec buffer.getvalue()
            client.write(hdfs_path, data=buffer.getvalue(), overwrite=True)
            
            print(f"Fichier Parquet {file_id} écrit avec succès dans HDFS.")
            return file_id

        except Exception as e:
            print(f"Erreur lors de l'écriture Parquet sur HDFS : {e}")
            return None
 

    @classmethod
    def get_json_data_by_llm(cls,text):


        # message prompt to return to the cohere
        message = f"""
                    You will be provided by a text then extract the attributes "surface, number of pieces, numbers of rooms, number of bathrooms, apartment status, age range, city location, general features and the price in (Dhs) ", in json

                        text:
                                    -"{text}"

                        Notice :    - For you give just a key value attributes in json format
                                    - For attributes that you didn't find write null
                                    - The result should be nothing rather than json
                                    - All the values should be in English language
                                    - Indicate the unites of each attributes (price,surface...)
                                    - General_features is a list. IF the the are no general_features, just return a list contain "Not specified"
                                    - For the city, you have to extract just the city , IF the city is not mentioned 
                                        you have to conclude it from the street if it's mentioned
                                    
                        **Important**:
                        -Respect the following nomination of the keys:
                            surface.
                            pieces_number.
                            rooms_number.
                            bathrooms_number.
                            apartment_status.
                            age_range.    
                            city.
                            general_features.   
                            price.
                            
                            
           """

        #
        # Make a chat request to the Cohere API
        res = cls.co.chat(
            model="command-nightly",
            message=message,

        )
        result = res.text.replace("```json", '').replace("```", "")
        result = json.loads(result)
        return result
    







       # @classmethod
    # def write_to_hdfs(cls, data):

    #     # Generate a unique file name

    #     file_id = f'{uuid.uuid4()}.txt'
    #     local_file_path = f'/tmp/{file_id}'

    #     # Write data to a temporary local file
    #     with open(local_file_path, 'w') as temp_file:
    #         temp_file.write(data + '\n')

    #     copy_laptop_to_wsl_docker_command = f'docker cp {local_file_path} namenode:/'
    #     put_laptop_into_hdfs_command = f'docker exec {HDFS_CONTAINER_NAME} bash -c "hdfs dfs -put {file_id} {HDFS_DES_PATH}"'
    #     remove_laptop_from_docker_container_command = f'docker exec {HDFS_CONTAINER_NAME} bash -c "rm {file_id}"'
    #     # Use subprocess to copy the file to HDFS
    #     try:
    #         # copy file from local (wind 11) to docker conatiner
    #         # subprocess.run(copy_laptop_to_wsl_docker_command, shell=True, check=True, stdout=subprocess.PIPE,
    #         #                stderr=subprocess.PIPE)
    #         #
    #         # # save the file into hdfs
    #         # subprocess.run(put_laptop_into_hdfs_command, shell=True, check=True, stdout=subprocess.PIPE,
    #         #                stderr=subprocess.PIPE)
    #         #
    #         # # remove the file from docker container
    #         # subprocess.run(remove_laptop_from_docker_container_command, shell=True, check=True, stdout=subprocess.PIPE,
    #         #                stderr=subprocess.PIPE)

    #         return file_id

    #     except subprocess.CalledProcessError as e:
    #         print(f"Error writing to HDFS: {e}")
    #         return


# ... (votre code précédent)


    # @classmethod
    # def retreive_data_from_hdfs(cls):

    #     laptops_dict = defaultdict(dict)

    #     # command to read the file from HDFS
    #     command = f'docker exec {HDFS_CONTAINER_NAME} bash -c "./{LAPTOP_RETREIVER_FILE}"'

    #     # Run the command using subprocess
    #     try:
    #         result = subprocess.run(command, shell=True, check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    #         result = result.stdout.decode('utf-8', errors='replace')
    #         laptops = result.split("|-|")
    #         for laptop in laptops[:-1]:
    #             hdfs_file_path, content = laptop.split("-->")
    #             # eleminate some stuff from hdfs_file_path
    #             hdfs_file_path = hdfs_file_path.replace('\n', '')
    #             file_name = os.path.basename(hdfs_file_path)
    #             laptops_dict[file_name] = {'content': content, 'hdfs_file_path': hdfs_file_path}

    #             # move laptop text file to detected directory in hdfs
    #             # command = f'docker exec {HDFS_CONTAINER_NAME} bash -c "hdfs dfs -mv {hdfs_file_path} {HDFS_DETECTED_LAPTOPS}"'
    #             # subprocess.run(command, shell=True, check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    #             # print(f'laptop {file_name} is detected and moved successefly')
    #             # print("------------------------------------------------------")

    #         # print('files are moved successefly')

    #         print(laptops_dict)
    #         return laptops_dict


    #     except subprocess.CalledProcessError as e:
    #         print("Error fetching file:", e.stderr.decode())





if __name__ == '__main__':
    api = APIs()

    for i in range(2):
        print(api.get_data())






















