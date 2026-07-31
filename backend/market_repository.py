"""
==========================================================
AI Smart Agriculture System
Market Repository
==========================================================
"""

from typing import List, Optional

from sqlalchemy.orm import Session

from market_model import Market


class MarketRepository:
    """
    Repository for Market database operations.
    """

    def __init__(self, db: Session):
        self.db = db

    # ======================================================
    # Create Market Record
    # ======================================================

    def create(
        self,
        market: Market
    ) -> Market:

        self.db.add(market)
        self.db.commit()
        self.db.refresh(market)

        return market

    # ======================================================
    # Save Market Record
    # ======================================================

    def save(
        self,
        market: Market
    ) -> Market:

        return self.create(market)

    # ======================================================
    # Get By ID
    # ======================================================

    def get_by_id(
        self,
        market_id: int
    ) -> Optional[Market]:

        return (
            self.db.query(Market)
            .filter(
                Market.id == market_id
            )
            .first()
        )

    # ======================================================
    # Get All Records
    # ======================================================

    def get_all(self) -> List[Market]:

        return (
            self.db.query(Market)
            .order_by(Market.id)
            .all()
        )
