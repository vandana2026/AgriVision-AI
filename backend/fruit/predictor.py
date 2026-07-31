"""
==========================================================
AI Smart Agriculture System
Fruit Disease Predictor
==========================================================
"""


import numpy as np


from .model_loader import FruitModelLoader
from .preprocess import FruitPreprocessor


from config import settings

from utils.label_loader import LabelLoader



class FruitPredictor:
    """
    AI Predictor for Fruit Disease Classification.
    """



    def __init__(self):


        # Load Model

        self.model = FruitModelLoader.get_model()



        # Load Classes From JSON

        self.class_names = LabelLoader.load(

            settings.FRUIT_LABELS

        )



    # ======================================================
    # Predict Fruit Disease
    # ======================================================


    def predict(

        self,

        image_path: str

    ):


        image = FruitPreprocessor.preprocess(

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


            "fruit_disease":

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



        image = FruitPreprocessor.preprocess(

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


                    "fruit_disease":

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