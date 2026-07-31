"""
==========================================================
AI Smart Agriculture System
Vegetable Disease Predictor
==========================================================
"""

import json
import numpy as np

from .model_loader import VegetableModelLoader
from .preprocess import VegetablePreprocessor

from config import settings



class VegetablePredictor:
    """
    AI Predictor for Vegetable Disease Classification.
    """



    def __init__(self):

        self.model = VegetableModelLoader.get_model()

        self.class_names = self.load_labels()



    # ======================================================
    # Load Labels
    # ======================================================

    def load_labels(self):

        with open(
            settings.VEGETABLE_LABELS,
            "r"
        ) as file:

            data = json.load(file)


        return data["classes"]





    # ======================================================
    # Predict Vegetable Disease
    # ======================================================

    def predict(
        self,
        image_path: str
    ):


        image = VegetablePreprocessor.preprocess(

            image_path

        )



        predictions = self.model.predict(

            image,

            verbose=0

        )[0]



        predicted_index = int(

            np.argmax(

                predictions

            )

        )



        confidence = float(

            predictions[predicted_index]

        )



        return {


            "vegetable_disease":

            self.class_names[predicted_index],



            "confidence":

            round(

                confidence * 100,

                2

            ),



            "class_index":

            predicted_index

        }





    # ======================================================
    # Top K Predictions
    # ======================================================

    def predict_top_k(

        self,

        image_path: str,

        top_k: int = 3

    ):



        image = VegetablePreprocessor.preprocess(

            image_path

        )



        predictions = self.model.predict(

            image,

            verbose=0

        )[0]



        indices = np.argsort(

            predictions

        )[::-1][:top_k]



        results = []



        for index in indices:


            results.append(

                {


                    "vegetable_disease":

                    self.class_names[index],



                    "confidence":

                    round(

                        float(

                            predictions[index]

                        ) * 100,

                        2

                    )

                }

            )



        return results