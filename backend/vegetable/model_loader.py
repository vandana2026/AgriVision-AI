"""
==========================================================
AI Smart Agriculture System
Vegetable Disease Model Loader
==========================================================
"""

import os

from tensorflow.keras.models import load_model

from config import settings



class VegetableModelLoader:
    """
    Loads and manages vegetable disease model.
    """

    _model = None



    # ======================================================
    # Load Model
    # ======================================================

    @classmethod
    def load(cls):

        if cls._model is None:


            model_path = settings.VEGETABLE_MODEL



            if not os.path.exists(model_path):

                raise FileNotFoundError(
                    f"Vegetable model not found: {model_path}"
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