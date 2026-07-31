"""
==========================================================
AI Smart Agriculture System
Label JSON Loader
==========================================================
"""


import json
import os



class LabelLoader:
    """
    Loads class labels from json files.
    """


    @staticmethod
    def load(
        path: str
    ):

        """
        Load labels.json
        """


        if not os.path.exists(path):

            raise FileNotFoundError(
                f"Label file not found: {path}"
            )


        with open(
            path,
            "r",
            encoding="utf-8"
        ) as file:

            labels = json.load(
                file
            )


        return labels