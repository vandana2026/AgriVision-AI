"""
==========================================================
AI Smart Agriculture System
Disease Model Loader
==========================================================
"""


import os


from keras.models import load_model


from config import settings





class DiseaseModelLoader:
    """
    Loads and manages disease detection AI model.
    """



    _model = None





    # ======================================================
    # Load Model
    # ======================================================


    @classmethod
    def load(cls):


        if cls._model is None:



            model_path = (

                settings.DISEASE_MODEL_PATH

            )



            if not os.path.exists(

                model_path

            ):


                raise FileNotFoundError(

                    f"Disease model not found: {model_path}"

                )



            cls._model = load_model(

                model_path

            )



        return cls._model





    # ======================================================
    # Get Model
    # ======================================================


    @classmethod
    def get_model(cls):


        return cls.load()