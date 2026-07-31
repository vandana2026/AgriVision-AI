"""
==========================================================
AI Smart Agriculture System
Disease Image Preprocessor
==========================================================
"""


import numpy as np

from PIL import Image

from config import settings





class DiseasePreprocessor:
    """
    Image preprocessing for disease classification model.
    """



    @staticmethod
    def preprocess(

        image_path: str

    ) -> np.ndarray:



        image = Image.open(

            image_path

        ).convert(

            "RGB"

        )



        image = image.resize(

            (

                settings.IMAGE_WIDTH,

                settings.IMAGE_HEIGHT

            )

        )



        image = np.array(

            image,

            dtype=np.float32

        )



        image = image / 255.0



        image = np.expand_dims(

            image,

            axis=0

        )



        return image





    @staticmethod
    def preprocess_image(

        image

    ) -> np.ndarray:
        """
        Preprocess PIL Image object.
        """



        image = image.convert(

            "RGB"

        )



        image = image.resize(

            (

                settings.IMAGE_WIDTH,

                settings.IMAGE_HEIGHT

            )

        )



        image = np.array(

            image,

            dtype=np.float32

        )



        image = image / 255.0



        image = np.expand_dims(

            image,

            axis=0

        )



        return image