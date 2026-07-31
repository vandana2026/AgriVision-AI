"""
==========================================================
AI Smart Agriculture System
Vegetable Image Preprocessor
==========================================================
"""

import numpy as np

from PIL import Image

from config import settings



class VegetablePreprocessor:
    """
    Image preprocessing for vegetable disease classification.
    """



    # ======================================================
    # Process Image Path
    # ======================================================

    @staticmethod
    def preprocess(

        image_path: str

    ) -> np.ndarray:


        image = Image.open(

            image_path

        ).convert(

            "RGB"

        )


        return VegetablePreprocessor.process(

            image

        )




    # ======================================================
    # Process PIL Image
    # ======================================================

    @staticmethod
    def preprocess_image(

        image

    ) -> np.ndarray:


        image = image.convert(

            "RGB"

        )


        return VegetablePreprocessor.process(

            image

        )





    # ======================================================
    # Common Processing
    # ======================================================

    @staticmethod
    def process(

        image

    ) -> np.ndarray:



        # Resize

        image = image.resize(

            (

                settings.IMAGE_WIDTH,

                settings.IMAGE_HEIGHT

            )

        )



        # Convert to numpy

        image = np.array(

            image,

            dtype=np.float32

        )



        # Normalize

        image = image / 255.0



        # Add batch dimension

        image = np.expand_dims(

            image,

            axis=0

        )



        return image