import type { CategoryMeta, Concept } from '@/lib/glossary/types';

export const categories: CategoryMeta[] = [
  { id: 'todos', label: 'Todos', color: 'bg-slate-100 text-slate-700' },
  { id: 'ml', label: 'Algoritmos de ML', color: 'bg-blue-100 text-blue-700' },
  { id: 'bigdata', label: 'Big Data', color: 'bg-emerald-100 text-emerald-700' },
  {
    id: 'preprocesamiento',
    label: 'Preprocesamiento',
    color: 'bg-amber-100 text-amber-700',
  },
  { id: 'metricas', label: 'Métricas', color: 'bg-violet-100 text-violet-700' },
  {
    id: 'correlacion',
    label: 'Matriz de Correlación',
    color: 'bg-rose-100 text-rose-700',
  },
];

export const concepts: Concept[] = [
  // ---------- Algoritmos de ML ----------
  {
    id: 'xgboost',
    name: 'XGBoost',
    category: 'ml',
    shortDefinition: 'Gradient boosting optimizado de alto rendimiento.',
    description:
      'XGBoost (Extreme Gradient Boosting) es una implementación eficiente y escalable de árboles de decisión potenciados por gradiente. Construye árboles de forma secuencial, donde cada nuevo árbol corrige los errores del anterior. Incluye regularización L1/L2, manejo de valores faltantes y paralelización, lo que lo hace muy popular en competiciones y problemas tabulares.',
    tags: ['boosting', 'árboles', 'supervisado'],
  },
  {
    id: 'random-forest',
    name: 'Random Forest',
    category: 'ml',
    shortDefinition: 'Conjunto de árboles de decisión con bagging.',
    description:
      'Random Forest es un método de ensamble que entrena múltiples árboles de decisión sobre subconjuntos aleatorios de datos y características (bagging). La predicción final se obtiene por votación (clasificación) o promedio (regresión). Reduce el sobreajuste de un árbol individual y ofrece una medida de importancia de variables.',
    tags: ['ensamble', 'bagging', 'árboles'],
  },
  {
    id: 'svm',
    name: 'SVM (Support Vector Machine)',
    category: 'ml',
    shortDefinition: 'Encuentra el hiperplano de margen máximo.',
    description:
      'Las Máquinas de Vectores de Soporte buscan el hiperplano que separa las clases con el mayor margen posible. Mediante el truco del kernel (lineal, polinómico, RBF) pueden modelar fronteras de decisión no lineales. Son eficaces en espacios de alta dimensión y con conjuntos de datos de tamaño moderado.',
    tags: ['kernel', 'margen', 'supervisado'],
  },
  {
    id: 'regresion-logistica',
    name: 'Regresión Logística',
    category: 'ml',
    shortDefinition: 'Clasificación mediante la función sigmoide.',
    description:
      'La Regresión Logística modela la probabilidad de pertenencia a una clase aplicando la función logística (sigmoide) a una combinación lineal de las características. Es interpretable, rápida de entrenar y sirve como línea base sólida para problemas de clasificación binaria y multiclase (softmax).',
    tags: ['clasificación', 'lineal', 'probabilidad'],
  },
  {
    id: 'regresion-lineal',
    name: 'Regresión Lineal',
    category: 'ml',
    shortDefinition: 'Modela una relación lineal entre variables.',
    description:
      'La Regresión Lineal ajusta una recta (o hiperplano) que minimiza el error cuadrático entre los valores predichos y reales. Es el modelo de regresión más básico, fácil de interpretar a través de sus coeficientes y útil como referencia inicial.',
    tags: ['regresión', 'lineal', 'mínimos cuadrados'],
  },
  {
    id: 'kmeans',
    name: 'K-Means',
    category: 'ml',
    shortDefinition: 'Agrupamiento en K clústeres por centroides.',
    description:
      'K-Means es un algoritmo de clustering no supervisado que particiona los datos en K grupos minimizando la distancia de cada punto al centroide de su clúster. Es rápido y simple, pero requiere fijar K de antemano y es sensible a la escala de las variables y a la inicialización.',
    tags: ['clustering', 'no supervisado', 'centroides'],
  },
  {
    id: 'dbscan',
    name: 'DBSCAN',
    category: 'ml',
    shortDefinition: 'Clustering basado en densidad.',
    description:
      'DBSCAN (Density-Based Spatial Clustering of Applications with Noise) agrupa puntos densamente conectados y marca como ruido los puntos aislados. No necesita especificar el número de clústeres, detecta formas arbitrarias y es robusto frente a outliers, pero depende de los parámetros eps y min_samples.',
    tags: ['clustering', 'densidad', 'outliers'],
  },
  {
    id: 'knn',
    name: 'K-Nearest Neighbors (KNN)',
    category: 'ml',
    shortDefinition: 'Clasifica según los vecinos más cercanos.',
    description:
      'KNN es un algoritmo de aprendizaje perezoso que clasifica una muestra según la clase mayoritaria de sus K vecinos más próximos (o promedio para regresión). No requiere entrenamiento explícito, pero es costoso en predicción y sensible a la escala de las características.',
    tags: ['instancia', 'distancia', 'supervisado'],
  },
  {
    id: 'decision-tree',
    name: 'Árbol de Decisión',
    category: 'ml',
    shortDefinition: 'Reglas jerárquicas de división de datos.',
    description:
      'Un Árbol de Decisión divide recursivamente el espacio de características mediante reglas que maximizan la pureza (Gini o entropía). Es altamente interpretable y no requiere escalado, pero tiende al sobreajuste si no se poda o limita su profundidad.',
    tags: ['árboles', 'interpretable', 'supervisado'],
  },
  {
    id: 'gradient-boosting',
    name: 'Gradient Boosting',
    category: 'ml',
    shortDefinition: 'Ensamble secuencial que minimiza el gradiente.',
    description:
      'Gradient Boosting construye modelos débiles (normalmente árboles) de manera secuencial, donde cada uno se ajusta al gradiente negativo de la función de pérdida del modelo anterior. Logra alta precisión en datos tabulares; variantes destacadas son XGBoost, LightGBM y CatBoost.',
    tags: ['boosting', 'ensamble', 'gradiente'],
  },
  {
    id: 'naive-bayes',
    name: 'Naive Bayes',
    category: 'ml',
    shortDefinition: 'Clasificador probabilístico basado en Bayes.',
    description:
      'Naive Bayes aplica el teorema de Bayes asumiendo independencia condicional entre las características. Pese a esa suposición "ingenua", funciona muy bien en clasificación de texto y problemas de alta dimensión, y es extremadamente rápido de entrenar.',
    tags: ['probabilístico', 'bayes', 'texto'],
  },
  {
    id: 'pca',
    name: 'PCA (Análisis de Componentes Principales)',
    category: 'ml',
    shortDefinition: 'Reducción de dimensionalidad lineal.',
    description:
      'PCA transforma las variables originales en un nuevo conjunto de componentes ortogonales que capturan la máxima varianza. Se usa para reducir dimensionalidad, eliminar redundancia (correlación) y visualizar datos de alta dimensión conservando la mayor información posible.',
    tags: ['dimensionalidad', 'varianza', 'no supervisado'],
  },
  {
    id: 'neural-network',
    name: 'Redes Neuronales',
    category: 'ml',
    shortDefinition: 'Capas de neuronas que aprenden patrones complejos.',
    description:
      'Las Redes Neuronales artificiales están formadas por capas de neuronas conectadas que aplican transformaciones no lineales. Mediante retropropagación ajustan sus pesos para aprender representaciones complejas. Son la base del Deep Learning en visión, lenguaje y series temporales.',
    tags: ['deep learning', 'backpropagation', 'no lineal'],
  },

  // ---------- Big Data ----------
  {
    id: 'hadoop',
    name: 'Apache Hadoop',
    category: 'bigdata',
    shortDefinition: 'Framework distribuido para almacenar y procesar datos.',
    description:
      'Hadoop es un framework de código abierto para el almacenamiento y procesamiento distribuido de grandes volúmenes de datos en clústeres de hardware común. Sus componentes principales son HDFS (almacenamiento), YARN (gestión de recursos) y MapReduce (procesamiento).',
    tags: ['distribuido', 'clúster', 'hdfs'],
  },
  {
    id: 'spark',
    name: 'Apache Spark',
    category: 'bigdata',
    shortDefinition: 'Motor de procesamiento en memoria de alta velocidad.',
    description:
      'Apache Spark es un motor unificado para procesamiento de datos a gran escala que ejecuta cálculos en memoria, siendo hasta 100x más rápido que MapReduce. Incluye módulos para SQL (Spark SQL), streaming, machine learning (MLlib) y grafos (GraphX).',
    tags: ['en memoria', 'rdd', 'distribuido'],
  },
  {
    id: 'mapreduce',
    name: 'MapReduce',
    category: 'bigdata',
    shortDefinition: 'Modelo de programación map + reduce.',
    description:
      'MapReduce es un modelo de programación para procesar grandes conjuntos de datos en paralelo. La fase Map transforma los datos en pares clave-valor y la fase Reduce agrega los resultados por clave. Es la base del procesamiento por lotes en Hadoop.',
    tags: ['paralelo', 'batch', 'clave-valor'],
  },
  {
    id: 'hdfs',
    name: 'HDFS',
    category: 'bigdata',
    shortDefinition: 'Sistema de archivos distribuido de Hadoop.',
    description:
      'HDFS (Hadoop Distributed File System) almacena archivos muy grandes dividiéndolos en bloques replicados a través de múltiples nodos, garantizando tolerancia a fallos y alto rendimiento de lectura. Sigue una arquitectura maestro-esclavo (NameNode y DataNodes).',
    tags: ['almacenamiento', 'bloques', 'replicación'],
  },
  {
    id: 'hive',
    name: 'Apache Hive',
    category: 'bigdata',
    shortDefinition: 'Data warehouse con consultas tipo SQL sobre Hadoop.',
    description:
      'Hive es una infraestructura de data warehouse construida sobre Hadoop que permite consultar y analizar grandes volúmenes de datos usando HiveQL, un lenguaje similar a SQL. Traduce las consultas a trabajos de MapReduce, Tez o Spark.',
    tags: ['sql', 'warehouse', 'hadoop'],
  },
  {
    id: 'kafka',
    name: 'Apache Kafka',
    category: 'bigdata',
    shortDefinition: 'Plataforma de streaming de eventos distribuida.',
    description:
      'Kafka es una plataforma distribuida de streaming que permite publicar, suscribirse y procesar flujos de eventos en tiempo real con alta tolerancia a fallos. Se organiza en topics, productores y consumidores, y es clave en arquitecturas de datos en tiempo real.',
    tags: ['streaming', 'eventos', 'tiempo real'],
  },
  {
    id: 'spark-streaming',
    name: 'Spark Streaming',
    category: 'bigdata',
    shortDefinition: 'Procesamiento de flujos de datos en micro-lotes.',
    description:
      'Spark Streaming (y Structured Streaming) procesa flujos de datos en tiempo casi real dividiéndolos en micro-lotes. Permite aplicar las mismas operaciones que en datos por lotes, integrándose con fuentes como Kafka, sockets o sistemas de archivos.',
    tags: ['streaming', 'micro-batch', 'tiempo real'],
  },
  {
    id: 'data-lake',
    name: 'Data Lake',
    category: 'bigdata',
    shortDefinition: 'Repositorio de datos crudos a gran escala.',
    description:
      'Un Data Lake almacena grandes cantidades de datos en su formato original (estructurados, semiestructurados y no estructurados) hasta que se necesiten. A diferencia de un data warehouse, aplica el esquema en la lectura, ofreciendo gran flexibilidad.',
    tags: ['almacenamiento', 'crudo', 'esquema en lectura'],
  },
  {
    id: 'yarn',
    name: 'YARN',
    category: 'bigdata',
    shortDefinition: 'Gestor de recursos y planificación de Hadoop.',
    description:
      'YARN (Yet Another Resource Negotiator) es la capa de gestión de recursos de Hadoop. Coordina la asignación de CPU y memoria entre las aplicaciones del clúster mediante el ResourceManager y los NodeManagers, permitiendo ejecutar múltiples motores de procesamiento.',
    tags: ['recursos', 'planificación', 'hadoop'],
  },
  {
    id: 'etl',
    name: 'ETL / ELT',
    category: 'bigdata',
    shortDefinition: 'Extracción, transformación y carga de datos.',
    description:
      'ETL (Extract, Transform, Load) es el proceso de extraer datos de diversas fuentes, transformarlos y cargarlos en un destino analítico. En ELT, la transformación ocurre tras la carga aprovechando la potencia del almacén. Son fundamentales en pipelines de datos.',
    tags: ['pipeline', 'integración', 'datos'],
  },

  // ---------- Preprocesamiento ----------
  {
    id: 'normalizacion',
    name: 'Normalización (Min-Max)',
    category: 'preprocesamiento',
    shortDefinition: 'Escala los valores al rango [0, 1].',
    description:
      'La normalización Min-Max reescala cada característica a un rango fijo, normalmente [0, 1], mediante (x - min) / (max - min). Es útil cuando se requieren valores acotados, como en redes neuronales o algoritmos basados en distancia.',
    tags: ['escalado', 'min-max', 'rango'],
  },
  {
    id: 'estandarizacion',
    name: 'Estandarización (Z-score)',
    category: 'preprocesamiento',
    shortDefinition: 'Centra en media 0 y desviación 1.',
    description:
      'La estandarización transforma cada variable restando su media y dividiendo por su desviación estándar (z = (x - μ) / σ), resultando en media 0 y varianza 1. Es recomendable para algoritmos sensibles a la escala como SVM, PCA o regresión regularizada.',
    tags: ['escalado', 'z-score', 'media-desviación'],
  },
  {
    id: 'one-hot',
    name: 'One-Hot Encoding',
    category: 'preprocesamiento',
    shortDefinition: 'Convierte categorías en columnas binarias.',
    description:
      'One-Hot Encoding transforma una variable categórica en varias columnas binarias, una por cada categoría posible, asignando 1 a la categoría presente y 0 al resto. Evita imponer un orden artificial, pero aumenta la dimensionalidad con muchas categorías.',
    tags: ['categórico', 'codificación', 'binario'],
  },
  {
    id: 'label-encoding',
    name: 'Label Encoding',
    category: 'preprocesamiento',
    shortDefinition: 'Asigna un entero a cada categoría.',
    description:
      'Label Encoding convierte cada categoría en un número entero único. Es compacto y adecuado para variables ordinales o modelos basados en árboles, pero puede introducir un orden falso en variables nominales si lo usa un modelo lineal.',
    tags: ['categórico', 'codificación', 'entero'],
  },
  {
    id: 'valores-faltantes',
    name: 'Manejo de Valores Faltantes',
    category: 'preprocesamiento',
    shortDefinition: 'Imputación o eliminación de datos ausentes.',
    description:
      'El manejo de valores faltantes incluye estrategias como eliminar filas/columnas, imputar con media, mediana o moda, usar modelos predictivos (KNN, MICE) o marcar la ausencia con indicadores. La elección depende del porcentaje y el patrón de los datos faltantes.',
    tags: ['imputación', 'nan', 'limpieza'],
  },
  {
    id: 'outliers',
    name: 'Detección de Outliers',
    category: 'preprocesamiento',
    shortDefinition: 'Identificación de valores atípicos.',
    description:
      'La detección de outliers localiza observaciones que se desvían notablemente del resto, usando métodos como el rango intercuartílico (IQR), z-score, boxplots o algoritmos como Isolation Forest. Tratarlos correctamente mejora la robustez del modelo.',
    tags: ['atípicos', 'iqr', 'limpieza'],
  },
  {
    id: 'feature-engineering',
    name: 'Feature Engineering',
    category: 'preprocesamiento',
    shortDefinition: 'Creación de nuevas variables informativas.',
    description:
      'La ingeniería de características consiste en crear, transformar o combinar variables para mejorar el rendimiento del modelo. Incluye extracción de fechas, agregaciones, interacciones, binning y transformaciones logarítmicas, aprovechando el conocimiento del dominio.',
    tags: ['features', 'transformación', 'dominio'],
  },
  {
    id: 'feature-selection',
    name: 'Selección de Características',
    category: 'preprocesamiento',
    shortDefinition: 'Elegir las variables más relevantes.',
    description:
      'La selección de características reduce el conjunto de variables conservando las más informativas mediante métodos de filtro (correlación, chi-cuadrado), envoltura (RFE) o embebidos (importancia de árboles, Lasso). Mejora la generalización y reduce el sobreajuste.',
    tags: ['features', 'reducción', 'relevancia'],
  },
  {
    id: 'train-test-split',
    name: 'División Train/Test',
    category: 'preprocesamiento',
    shortDefinition: 'Separar datos de entrenamiento y prueba.',
    description:
      'La división Train/Test separa el conjunto de datos en una parte para entrenar el modelo y otra para evaluarlo de forma imparcial. Es habitual reservar un 20-30% para prueba y usar validación cruzada para una estimación más robusta del rendimiento.',
    tags: ['validación', 'split', 'evaluación'],
  },
  {
    id: 'cross-validation',
    name: 'Validación Cruzada',
    category: 'preprocesamiento',
    shortDefinition: 'Evaluación rotando particiones de datos.',
    description:
      'La validación cruzada (k-fold) divide los datos en k particiones, entrenando con k-1 y evaluando con la restante, rotando el proceso. Promediar los resultados ofrece una estimación más fiable del rendimiento y reduce la dependencia de una única división.',
    tags: ['k-fold', 'validación', 'robustez'],
  },
  {
    id: 'balanceo-clases',
    name: 'Balanceo de Clases (SMOTE)',
    category: 'preprocesamiento',
    shortDefinition: 'Corrige conjuntos de datos desbalanceados.',
    description:
      'El balanceo de clases aborda el desbalance entre categorías mediante sobremuestreo (SMOTE, que genera ejemplos sintéticos), submuestreo o ponderación de clases. Es crucial cuando la clase minoritaria es la de interés, como en detección de fraude.',
    tags: ['desbalance', 'smote', 'muestreo'],
  },

  // ---------- Métricas ----------
  {
    id: 'accuracy',
    name: 'Accuracy (Exactitud)',
    category: 'metricas',
    shortDefinition: 'Proporción de predicciones correctas.',
    description:
      'La exactitud mide el porcentaje de predicciones correctas sobre el total: (VP + VN) / total. Es intuitiva, pero engañosa en conjuntos de datos desbalanceados, donde una clase dominante puede inflar el valor sin reflejar el rendimiento real.',
    tags: ['clasificación', 'correctas'],
  },
  {
    id: 'precision',
    name: 'Precision (Precisión)',
    category: 'metricas',
    shortDefinition: 'De lo predicho positivo, cuánto acierta.',
    description:
      'La precisión es la proporción de verdaderos positivos entre todas las predicciones positivas: VP / (VP + FP). Responde a "de los casos que predije como positivos, ¿cuántos lo eran realmente?" y es clave cuando los falsos positivos son costosos.',
    tags: ['clasificación', 'falsos positivos'],
  },
  {
    id: 'recall',
    name: 'Recall (Sensibilidad)',
    category: 'metricas',
    shortDefinition: 'De los positivos reales, cuántos detecta.',
    description:
      'El recall (o sensibilidad) es la proporción de verdaderos positivos entre todos los positivos reales: VP / (VP + FN). Responde a "de todos los casos positivos reales, ¿cuántos detecté?" y es vital cuando los falsos negativos son críticos (ej. diagnóstico).',
    tags: ['clasificación', 'falsos negativos'],
  },
  {
    id: 'f1-score',
    name: 'F1-Score',
    category: 'metricas',
    shortDefinition: 'Media armónica de precisión y recall.',
    description:
      'El F1-Score combina precisión y recall en una sola métrica mediante su media armónica: 2 · (P · R) / (P + R). Es útil cuando se busca un equilibrio entre ambos y en problemas con clases desbalanceadas.',
    tags: ['clasificación', 'equilibrio'],
  },
  {
    id: 'roc-auc',
    name: 'ROC-AUC',
    category: 'metricas',
    shortDefinition: 'Área bajo la curva ROC.',
    description:
      'La curva ROC representa la tasa de verdaderos positivos frente a la de falsos positivos a distintos umbrales. El AUC (área bajo la curva) resume la capacidad del modelo para distinguir entre clases: 1.0 es perfecto y 0.5 equivale al azar.',
    tags: ['clasificación', 'umbral', 'discriminación'],
  },
  {
    id: 'matriz-confusion',
    name: 'Matriz de Confusión',
    category: 'metricas',
    shortDefinition: 'Tabla de aciertos y errores por clase.',
    description:
      'La matriz de confusión cruza las predicciones con los valores reales mostrando verdaderos positivos, verdaderos negativos, falsos positivos y falsos negativos. Es la base para calcular precisión, recall, F1 y otras métricas de clasificación.',
    tags: ['clasificación', 'vp-vn-fp-fn'],
  },
  {
    id: 'rmse',
    name: 'RMSE',
    category: 'metricas',
    shortDefinition: 'Raíz del error cuadrático medio.',
    description:
      'El RMSE (Root Mean Squared Error) es la raíz cuadrada del promedio de los errores al cuadrado. Penaliza fuertemente los errores grandes y se expresa en las mismas unidades que la variable objetivo, facilitando su interpretación en regresión.',
    tags: ['regresión', 'error'],
  },
  {
    id: 'mae',
    name: 'MAE',
    category: 'metricas',
    shortDefinition: 'Error absoluto medio.',
    description:
      'El MAE (Mean Absolute Error) es el promedio de los valores absolutos de los errores. A diferencia del RMSE, trata todos los errores por igual sin penalizar especialmente los grandes, lo que lo hace más robusto frente a outliers.',
    tags: ['regresión', 'error', 'robusto'],
  },
  {
    id: 'r2',
    name: 'R² (Coeficiente de Determinación)',
    category: 'metricas',
    shortDefinition: 'Varianza explicada por el modelo.',
    description:
      'El R² indica qué proporción de la varianza de la variable objetivo es explicada por el modelo, en un rango habitual de 0 a 1. Un valor cercano a 1 indica buen ajuste, mientras que valores negativos señalan un modelo peor que la media.',
    tags: ['regresión', 'varianza explicada'],
  },
  {
    id: 'mse',
    name: 'MSE',
    category: 'metricas',
    shortDefinition: 'Error cuadrático medio.',
    description:
      'El MSE (Mean Squared Error) promedia los errores al cuadrado entre predicciones y valores reales. Es la función de pérdida más usada en regresión, derivable y sensible a outliers; su raíz cuadrada es el RMSE.',
    tags: ['regresión', 'error', 'pérdida'],
  },

  // ---------- Matriz de Correlación (variables sísmicas) ----------
  {
    id: 'matriz-correlacion',
    name: 'Matriz de Correlación',
    category: 'correlacion',
    shortDefinition: 'Tabla de correlaciones entre variables numéricas.',
    description:
      'Una matriz de correlación muestra el coeficiente de correlación (normalmente de Pearson, de -1 a 1) entre cada par de variables numéricas. Ayuda a identificar relaciones lineales, redundancia y multicolinealidad. En el dataset sísmico se calcula entre magnitude, depth_km, sig, nst, gap, rms, felt, cdi y mmi.',
    tags: ['pearson', 'correlación', 'variables'],
  },
  {
    id: 'var-magnitude',
    name: 'magnitude',
    category: 'correlacion',
    shortDefinition: 'Magnitud del sismo (energía liberada).',
    description:
      'La variable magnitude representa la magnitud del terremoto, una medida logarítmica de la energía liberada en el foco sísmico. Suele correlacionarse positivamente con la significancia (sig) y con el número de reportes sentidos (felt), siendo una de las variables más relevantes del dataset.',
    tags: ['sísmico', 'magnitud', 'energía'],
  },
  {
    id: 'var-depth-km',
    name: 'depth_km',
    category: 'correlacion',
    shortDefinition: 'Profundidad del hipocentro en kilómetros.',
    description:
      'La variable depth_km indica la profundidad en kilómetros a la que se origina el sismo. Sismos superficiales suelen percibirse con mayor intensidad en superficie, por lo que esta variable puede correlacionarse de forma negativa con la intensidad percibida (mmi, cdi).',
    tags: ['sísmico', 'profundidad', 'hipocentro'],
  },
  {
    id: 'var-sig',
    name: 'sig',
    category: 'correlacion',
    shortDefinition: 'Significancia del evento sísmico.',
    description:
      'La variable sig (significance) es un índice calculado por el USGS que cuantifica la importancia del evento combinando magnitud, número de reportes y daño potencial. Valores altos indican eventos más significativos, por lo que correlaciona fuertemente con magnitude y felt.',
    tags: ['sísmico', 'significancia', 'usgs'],
  },
  {
    id: 'var-nst',
    name: 'nst',
    category: 'correlacion',
    shortDefinition: 'Número de estaciones que registraron el sismo.',
    description:
      'La variable nst (number of stations) indica cuántas estaciones sismográficas se utilizaron para determinar la localización del evento. Un mayor número de estaciones suele mejorar la precisión de la localización y reduce el valor de gap.',
    tags: ['sísmico', 'estaciones', 'localización'],
  },
  {
    id: 'var-gap',
    name: 'gap',
    category: 'correlacion',
    shortDefinition: 'Mayor brecha azimutal entre estaciones.',
    description:
      'La variable gap es la mayor separación azimutal (en grados) entre estaciones que registraron el evento. Un gap pequeño indica una buena cobertura geométrica y una localización más fiable; valores grandes implican mayor incertidumbre en la ubicación.',
    tags: ['sísmico', 'azimut', 'incertidumbre'],
  },
  {
    id: 'var-rms',
    name: 'rms',
    category: 'correlacion',
    shortDefinition: 'Error cuadrático medio de los tiempos de llegada.',
    description:
      'La variable rms (root mean square) mide el error cuadrático medio entre los tiempos de llegada observados y calculados de las ondas sísmicas. Valores bajos indican un buen ajuste del modelo de localización del sismo.',
    tags: ['sísmico', 'error', 'ajuste'],
  },
  {
    id: 'var-felt',
    name: 'felt',
    category: 'correlacion',
    shortDefinition: 'Número de reportes de personas que lo sintieron.',
    description:
      'La variable felt cuenta cuántos reportes ciudadanos ("Did You Feel It?") indican que el sismo fue percibido. Está correlacionada con la magnitud y la intensidad percibida, aunque también depende de la densidad de población cercana al epicentro.',
    tags: ['sísmico', 'reportes', 'percepción'],
  },
  {
    id: 'var-cdi',
    name: 'cdi',
    category: 'correlacion',
    shortDefinition: 'Intensidad reportada por la comunidad.',
    description:
      'La variable cdi (Community Determined Intensity) es la intensidad máxima reportada por la comunidad a través de cuestionarios ciudadanos. Se relaciona con la intensidad instrumental (mmi) y con el número de reportes (felt).',
    tags: ['sísmico', 'intensidad', 'comunidad'],
  },
  {
    id: 'var-mmi',
    name: 'mmi',
    category: 'correlacion',
    shortDefinition: 'Intensidad de Mercalli modificada estimada.',
    description:
      'La variable mmi (Modified Mercalli Intensity) representa la intensidad instrumental máxima estimada del sacudimiento del terreno. Junto con cdi describe los efectos percibidos del sismo y suele correlacionarse negativamente con la profundidad (depth_km).',
    tags: ['sísmico', 'mercalli', 'intensidad'],
  },
];
