"""
==========================================================
AI Smart Agriculture System
Chart Utilities
==========================================================
"""

import io
from typing import Dict, List, Optional

import matplotlib.pyplot as plt


# ==========================================================
# Bar Chart
# ==========================================================

def generate_bar_chart(
    labels: List[str],
    values: List[float],
    title: str = "Bar Chart",
    xlabel: str = "",
    ylabel: str = "",
    figsize: tuple = (8, 5)
) -> bytes:
    """
    Generate bar chart and return PNG bytes.
    """

    fig, ax = plt.subplots(figsize=figsize)

    ax.bar(labels, values)

    ax.set_title(title)
    ax.set_xlabel(xlabel)
    ax.set_ylabel(ylabel)

    plt.xticks(rotation=20)

    buffer = io.BytesIO()

    plt.tight_layout()
    plt.savefig(
        buffer,
        format="png",
        dpi=200
    )

    plt.close(fig)

    buffer.seek(0)

    return buffer.getvalue()


# ==========================================================
# Pie Chart
# ==========================================================

def generate_pie_chart(
    labels: List[str],
    values: List[float],
    title: str = "Pie Chart",
    figsize: tuple = (6, 6)
) -> bytes:
    """
    Generate pie chart.
    """

    fig, ax = plt.subplots(figsize=figsize)

    ax.pie(
        values,
        labels=labels,
        autopct="%1.1f%%",
        startangle=90
    )

    ax.set_title(title)

    buffer = io.BytesIO()

    plt.tight_layout()
    plt.savefig(
        buffer,
        format="png",
        dpi=200
    )

    plt.close(fig)

    buffer.seek(0)

    return buffer.getvalue()


# ==========================================================
# Line Chart
# ==========================================================

def generate_line_chart(
    labels: List[str],
    values: List[float],
    title: str = "Line Chart",
    xlabel: str = "",
    ylabel: str = "",
    figsize: tuple = (8, 5)
) -> bytes:
    """
    Generate line chart.
    """

    fig, ax = plt.subplots(figsize=figsize)

    ax.plot(
        labels,
        values,
        marker="o",
        linewidth=2
    )

    ax.set_title(title)
    ax.set_xlabel(xlabel)
    ax.set_ylabel(ylabel)

    plt.xticks(rotation=20)

    buffer = io.BytesIO()
# ==========================================================
# Backward Compatibility Wrapper
# ==========================================================

def generate_chart(
    *args,
    **kwargs
):
    """
    Generic chart generator wrapper.
    Keeps compatibility with services.
    """

    return generate_bar_chart(
        *args,
        **kwargs
    )
   