"""
==========================================================
AI Smart Agriculture System
Fruit Disease Model Loader
==========================================================
"""


import os

from tensorflow.keras.models import load_model

from config import settings



class FruitModelLoader:
    """
    Loads and manages fruit disease model.
    """


    _model = None



    # ======================================================
    # Load Model
    # ======================================================

    @classmethod
    def load(cls):

        if cls._model is None:


            model_path = settings.FRUIT_MODEL



            if not os.path.exists(model_path):

                raise FileNotFoundError(
                    f"Fruit model not found: {model_path}"
                )



            try:

                cls._model = load_model(
                    model_path
                )


            except Exception as e:

                raise RuntimeError(
                    f"Failed to load fruit model: {e}"
                )



        return cls._model



    # ======================================================
    # Get Model
    # ======================================================

    @classmethod
    def get_model(cls):

        return cls.load()