from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):


    DATA_SRC: str
    HDFS_DES_PATH: str
    COHERE_API_KEY: str
    RAW_DATA_TOPIC :str
    HOST : str
    DATABASE :str
    PORT :str

    class Config:
        env_file =".env"

def get_settings():
    return Settings()
