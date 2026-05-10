import pandas as pd
from sklearn.ensemble import RandomForestRegressor

class ForecastingService:

    def train(self, dataframe):
        X = dataframe[["ad_spend", "website_visits", "conversions"]]
        y = dataframe["revenue"]

        model = RandomForestRegressor()
        model.fit(X, y)

        return model