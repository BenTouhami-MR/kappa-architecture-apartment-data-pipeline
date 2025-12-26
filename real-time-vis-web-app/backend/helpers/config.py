from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):

    HOST: str
    DATABASE: str
    PORT: int
    frontend_origin : str

    class Config:

        env_file=".env"


def get_setting():
    return Settings()