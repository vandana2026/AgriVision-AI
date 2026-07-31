"""
==========================================================
AI Smart Agriculture System
Crop Model Loader
==========================================================
"""

import os
import joblib

from config import settings



class CropModelLoader:
    """
    Loads crop recommendation model package.
    """

    _model_package = None


    # ======================================================
    # Load Model
    # ======================================================

    @classmethod
    def load(cls):

        if cls._model_package is None:


            model_path = settings.CROP_MODEL


            if not os.path.exists(model_path):

                raise FileNotFoundError(
                    f"Crop model not found: {model_path}"
                )


            package = joblib.load(
                model_path
            )


            required_keys = [
                "model",
                "encoder",
                "classes",
                "features"
            ]


            for key in required_keys:

                if key not in package:

                    raise ValueError(
                        f"Invalid crop model.pkl. Missing key: {key}"
                    )


            cls._model_package = package



        return cls._model_package



    # ======================================================
    # Get Model
    # ======================================================

    @classmethod
    def get_model(cls):

        return cls.load()