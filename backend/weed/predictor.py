"""
==========================================================
AI Smart Agriculture System
Weed Classification Predictor
==========================================================
"""

import json
import numpy as np


from .model_loader import WeedModelLoader
from .preprocess import WeedPreprocessor

from config import settings



class WeedPredictor:


    def __init__(self):

        self.model = WeedModelLoader.get_model()

        self.class_names = self.load_labels()



    # ======================================================
    # Load Labels
    # ======================================================

    def load_labels(self):

        with open(
            settings.WEED_LABELS,
            "r"
        ) as file:

            data = json.load(file)


        return data["classes"]




    # ======================================================
    # Predict Weed
    # ======================================================

    def predict(

        self,

        image_path:str

    ):


        image = WeedPreprocessor.preprocess(

            image_path

        )



        predictions = self.model.predict(

            image,

            verbose=0

        )[0]



        index = int(

            np.argmax(

                predictions

            )

        )



        confidence = float(

            predictions[index]

        )



        return {


            "weed_type":

            self.class_names[index],



            "confidence":

            round(

                confidence*100,

                2

            ),



            "class_index":

            index

        }