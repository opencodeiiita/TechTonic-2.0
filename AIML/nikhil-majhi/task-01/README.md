# Task 01: Exploratory Data Analysis (EDA) with Python

**Contributor:** `nikhil-majhi`  
**Target Branch:** `aiml`

## Dataset Used

- **Iris Dataset** (public CSV from `seaborn-data` / UCI Machine Learning Repository): 150 samples across 3 flower species (`setosa`, `versicolor`, `virginica`) with 4 numeric measurements (`sepal_length`, `sepal_width`, `petal_length`, `petal_width` in cm).

## Analysis Performed

1. **Data Loading & Inspection:** Loaded the CSV into a Pandas DataFrame and inspected `head()`, `shape`, and `info()`.
2. **Data Cleaning:** Checked for missing values (`isnull().sum()`) and duplicates (`duplicated().sum()`), with median imputation as a safeguard for numeric columns.
3. **Summary Statistics:** Computed `describe()`, mean, and median across all numeric features.
4. **Visualizations (4 plots):**
   - **Histogram:** Distribution of `petal_length` grouped by `species`.
   - **Bar Chart:** Average `petal_length` per `species`.
   - **Scatter Plot:** `petal_length` vs. `petal_width` colored by `species`.
   - **Correlation Heatmap (Bonus):** Pairwise correlations among the 4 numeric features.

## Key Insights

- **Class Balance:** The dataset is evenly balanced with 50 samples per species (`setosa`, `versicolor`, `virginica`).
- **Strong Separation:** `setosa` has noticeably smaller petals (`petal_length` around 1.46 cm on average) and forms a completely separate cluster in the petal scatter plot.
- **High Feature Correlation:** `petal_length` and `petal_width` are strongly positively correlated, making them the most informative features for distinguishing species, whereas `versicolor` and `virginica` overlap slightly near their boundary.

## How This Dataset Can Be Used in ML

This is a classic **multi-class classification** dataset: using the 4 sepal/petal measurements as input features (`X`) and `species` as the target label (`y`), models like Logistic Regression, k-NN, Decision Trees, or SVM can predict the flower species with high accuracy.
