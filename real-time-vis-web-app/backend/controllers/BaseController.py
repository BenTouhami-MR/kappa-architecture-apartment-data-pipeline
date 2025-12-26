from helpers import get_setting

class BaseController:

    def __init__(self):
        self.app_settings = get_setting()