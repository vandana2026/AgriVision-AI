"""
==========================================================
AI Smart Agriculture System
Weed Detection Model Loader
==========================================================
"""

import os

from tensorflow.keras.models import load_model

from config import settings



class WeedModelLoader:
    """
    Loads TensorFlow/Keras weed classification model.
    """

    _model = None


    @classmethod
    def load(cls):

        if cls._model is None:


            model_path = settings.WEED_MODEL



            if not os.path.exists(model_path):

                raise FileNotFoundError(
                    f"Weed model not found: {model_path}"
                )



            cls._model = load_model(

                model_path

            )


        return cls._model



    @classmethod
    def get_model(cls):

        return cls.load()