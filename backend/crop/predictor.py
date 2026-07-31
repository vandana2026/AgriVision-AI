"""
==========================================================
AI Smart Agriculture System
Crop Recommendation Predictor
==========================================================
"""


import numpy as np


from .model_loader import CropModelLoader
from .preprocess import CropPreprocessor




class CropPredictor:
    """
    Crop recommendation predictor.
    """



    def __init__(self):


        package = CropModelLoader.get_model()



        self.model = package["model"]


        self.encoder = package["encoder"]


        self.class_names = package["classes"]




    # ======================================================
    # Single Crop Prediction
    # ======================================================


    def predict(

        self,

        nitrogen: float,

        phosphorus: float,

        potassium: float,

        temperature: float,

        humidity: float,

        ph: float,

        rainfall: float

    ):


        features = CropPreprocessor.preprocess(

            nitrogen,

            phosphorus,

            potassium,

            temperature,

            humidity,

            ph,

            rainfall

        )



        prediction = self.model.predict(

            features

        )[0]



        crop_name = self.encoder.inverse_transform(

            [prediction]

        )[0]



        response = {


            "recommended_crop": crop_name


        }



        # Confidence Score

        if hasattr(

            self.model,

            "predict_proba"

        ):


            probabilities = self.model.predict_proba(

                features

            )[0]



            confidence = np.max(

                probabilities

            )



            response["confidence"] = round(

                float(confidence) * 100,

                2

            )



        return response





    # ======================================================
    # Top K Recommendations
    # ======================================================


    def predict_top_k(

        self,

        nitrogen: float,

        phosphorus: float,

        potassium: float,

        temperature: float,

        humidity: float,

        ph: float,

        rainfall: float,

        top_k: int = 3

    ):



        if not hasattr(

            self.model,

            "predict_proba"

        ):


            raise Exception(

                "Model does not support probability prediction"

            )




        features = CropPreprocessor.preprocess(

            nitrogen,

            phosphorus,

            potassium,

            temperature,

            humidity,

            ph,

            rainfall

        )



        probabilities = self.model.predict_proba(

            features

        )[0]



        indices = np.argsort(

            probabilities

        )[::-1][:top_k]



        results = []



        for index in indices:


            crop_name = self.encoder.inverse_transform(

                [index]

            )[0]



            results.append(

                {


                    "crop": crop_name,


                    "confidence": round(

                        float(

                            probabilities[index]

                        ) * 100,

                        2

                    )


                }

            )



        return results