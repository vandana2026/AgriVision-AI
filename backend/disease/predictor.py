"""
==========================================================
AI Smart Agriculture System
Disease Predictor
==========================================================
"""


import numpy as np


from .model_loader import DiseaseModelLoader
from .preprocess import DiseasePreprocessor


from config import settings





class DiseasePredictor:
    """
    AI predictor for disease classification.
    """



    def __init__(self):


        self.model = (

            DiseaseModelLoader

            .get_model()

        )


        self.class_names = (

            settings.DISEASE_CLASSES

        )





    # ======================================================
    # Predict Disease
    # ======================================================


    def predict(

        self,

        image_path:str

    ):



        image = (

            DiseasePreprocessor

            .preprocess(

                image_path

            )

        )



        predictions = (

            self.model.predict(

                image,

                verbose=0

            )

        )



        predictions = predictions[0]



        predicted_index = (

            int(

                np.argmax(

                    predictions

                )

            )

        )



        confidence = (

            float(

                predictions[

                    predicted_index

                ]

            )

        )



        disease = (

            self.class_names[

                predicted_index

            ]

        )



        return {


            "prediction":

            disease,


            "confidence":

            round(

                confidence * 100,

                2

            ),


            "class_index":

            predicted_index


        }





    # ======================================================
    # Top-K Predictions
    # ======================================================


    def predict_top_k(

        self,

        image_path:str,

        top_k:int=3

    ):



        image = (

            DiseasePreprocessor

            .preprocess(

                image_path

            )

        )



        predictions = (

            self.model.predict(

                image,

                verbose=0

            )[0]

        )



        indices = (

            np.argsort(

                predictions

            )[::-1][:top_k]

        )



        results = []



        for index in indices:


            results.append(

                {

                    "disease":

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