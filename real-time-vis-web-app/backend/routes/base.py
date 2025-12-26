from fastapi import APIRouter
from helpers import get_setting
from controllers import DataController

settings = get_setting()

base_router = APIRouter(
    prefix="/api/data"

)

@base_router.get("/total_apartments")
async def nbre_aparmtens():
    total_apartments = DataController().get_number_of_appartment()

    # return {
    #     "totalApartments":total_apartments
    # }
    return round(total_apartments,2)


#================== Price =============================#
@base_router.get("/min_price")
async def max_price():
    max_price = DataController().get_max_price()

    # return {
    #     "maxPrice":max_price
    # }
    return round(max_price,2)

@base_router.get("/max_price")
async def min_price():
    min_price = DataController().get_min_price()

    # return {
    #     "minPrice":min_price
    # }
    return round(min_price,2)

@base_router.get("/average_price")
async def min_price():
    avg_price = DataController().get_avg_price()

    # return {
    #     "averagePrice":avg_price
    # }
    return round(float(avg_price),2)


#================== Surface =============================#
@base_router.get("/min_surface")
async def min_surface():
    min_surface = DataController().get_min_surface()

    # return {
    #     "minSurface":min_surface
    # }
    return round(min_surface,2)

@base_router.get("/max_surface")
async def max_surface():
    min_surface = DataController().get_max_surface()

    # return {
    #     "maxSurface":min_surface
    # }
    return round(min_surface,2)

@base_router.get("/average_surface")
async def min_surface():
    avg_surface = DataController().get_avg_surface()

    # return {
    #     "averageSurface":avg_surface
    # }
    return round(float(avg_surface),2)



#============ per city ======================
@base_router.get("/nbre_apartments_per_city") 
async def apartments_count_per_city():
        return DataController().get_number_appartments_per_city()
    
@base_router.get("/avg_price_per_city")
async def avg_price_per_city():
        return DataController().get_avg_price_per_city()
    
    
@base_router.get("/nbre_apartments_per_status")
async def apartments_count_per_status():
        return DataController().get_number_appartments_per_status()

@base_router.get("/features_per_city")
async def features_per_city():
        return DataController().get_features_per_city()
    