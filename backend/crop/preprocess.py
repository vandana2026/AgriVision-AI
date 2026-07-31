"""
==========================================================
AI Smart Agriculture System
Crop Data Preprocessor
==========================================================
"""

import numpy as np



class CropPreprocessor:
    """
    Prepares crop input features.
    """



    @staticmethod
    def preprocess(

        nitrogen: float,

        phosphorus: float,

        potassium: float,

        temperature: float,

        humidity: float,

        ph: float,

        rainfall: float

    ):


        features = np.array(

            [[

                nitrogen,

                phosphorus,

                potassium,

                temperature,

                humidity,

                ph,

                rainfall

            ]],

            dtype=float

        )


        return features