from .BaseController import BaseController
import clickhouse_connect as clh
import json

class DataController(BaseController):

    clikhouse_client =None    

    def __init__(self) -> None:
        super().__init__()
        print(self.app_settings.HOST)
        DataController.clikhouse_client= clh.get_client(host=self.app_settings.HOST,
                                                        database=self.app_settings.DATABASE,
                                                        port=self.app_settings.PORT
                                                        )
        

    @classmethod
    def get_number_of_appartment(cls):
        return cls.clikhouse_client.command("select count(*) as totalApartments from APARTMENTS.apartments_mtView") 
        



                #========= Price ================

    @classmethod
    def get_max_price(cls):
        return cls.clikhouse_client.command("select MAX(price) as maxPrice from APARTMENTS.apartments_mtView")  # Simple query to test connection
 
        
    @classmethod
    def get_min_price(cls):
        return cls.clikhouse_client.command("select MIN(price) as minPrice from APARTMENTS.apartments_mtView") 
    
    
        
    @classmethod
    def get_avg_price(cls):
        return cls.clikhouse_client.command("select avg(price) as averagePrice from APARTMENTS.apartments_mtView") 
 

                #========= Surface ================

    @classmethod
    def get_max_surface(cls):
        return cls.clikhouse_client.command("select MAX(surface) as maxSurface from APARTMENTS.apartments_mtView")  # Simple query to test connection
 
        
    @classmethod
    def get_min_surface(cls):
        return cls.clikhouse_client.command("select MIN(surface) as minSurface from APARTMENTS.apartments_mtView") 
    
    
        
    @classmethod
    def get_avg_surface(cls):
        return cls.clikhouse_client.command("select avg(surface) as averageSurface from APARTMENTS.apartments_mtView") 
 
        
    @classmethod
    def get_number_appartments_per_city(cls):
        retreived_data = cls.clikhouse_client.query_df("select city,count(*) as count from APARTMENTS.apartments_mtView group by city").to_json(orient="records")
        return  json.loads(retreived_data)

    @classmethod
    def get_avg_price_per_city(cls):
        retreived_data = cls.clikhouse_client.query_df("select city,avg(price) as avgPrice from APARTMENTS.apartments_mtView group by city").to_json(orient="records")
        return  json.loads(retreived_data)
    

    @classmethod
    def get_number_appartments_per_status(cls):
        retreived_data = cls.clikhouse_client.query_df("select apartment_status as status,count(*) as count from APARTMENTS.apartments_mtView group by apartment_status").to_json(orient="records")
        return  json.loads(retreived_data)
    
    @classmethod
    def get_features_per_city(cls):
        retreived_data = cls.clikhouse_client.query_df("select * from APARTMENTS.features_city_count").to_json(orient="records")
        return json.loads(retreived_data)
    
    

        



    



    

