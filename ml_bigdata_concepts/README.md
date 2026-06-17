# Glosario ML & Big Data

Aplicación web construida con **Next.js 14 (App Router)**, **TypeScript** y **Tailwind CSS** que ofrece un glosario interactivo de conceptos de **Machine Learning** y **Big Data**. Incluye búsqueda en tiempo real, filtros por categoría, diseño responsive en modo claro y exportación a **PDF** de los conceptos visibles.

![Tema](https://img.shields.io/badge/tema-claro-blue) ![Next.js](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

## ✨ Características

- **+50 conceptos** organizados en 5 categorías:
  - **Algoritmos de ML**: XGBoost, Random Forest, SVM, Regresión Logística/Lineal, K-Means, DBSCAN, KNN, Árbol de Decisión, Gradient Boosting, Naive Bayes, PCA, Redes Neuronales.
  - **Big Data**: Hadoop, Spark, MapReduce, HDFS, Hive, Kafka, Spark Streaming, Data Lake, YARN, ETL/ELT.
  - **Preprocesamiento**: normalización, estandarización, one-hot/label encoding, valores faltantes, outliers, feature engineering/selection, train/test split, validación cruzada, balanceo de clases (SMOTE).
  - **Métricas**: accuracy, precision, recall, F1-score, ROC-AUC, matriz de confusión, RMSE, MAE, MSE, R².
  - **Matriz de Correlación** (variables sísmicas): `magnitude`, `depth_km`, `sig`, `nst`, `gap`, `rms`, `felt`, `cdi`, `mmi`.
- 🔎 **Búsqueda en tiempo real** por nombre, definición y etiquetas.
- 🏷️ **Filtros por categoría** con un clic.
- 📄 **Exportar a PDF** los conceptos filtrados/buscados (título, fecha, categoría y definiciones).
- 📱 **Diseño responsive** y tema claro limpio.

## 🛠️ Tecnologías

- Next.js 14 (App Router) + React 18
- TypeScript
- Tailwind CSS
- jsPDF (generación de PDF en el cliente)

## 🚀 Instalación con npm (desarrollo local)

Requisitos: **Node.js 18+** y npm.

```bash
# 1. Entrar en el directorio del proyecto
cd ml_bigdata_concepts

# 2. Instalar dependencias
npm install

# 3. Ejecutar en modo desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Build de producción

```bash
npm run build
npm start
```

## 🐳 Ejecución con Docker

### Opción A — Docker Compose (recomendado)

```bash
docker compose up --build
```

La app quedará disponible en [http://localhost:3000](http://localhost:3000).
Para detenerla:

```bash
docker compose down
```

### Opción B — Docker manual

```bash
# Construir la imagen
docker build -t ml-bigdata-concepts .

# Ejecutar el contenedor
docker run -p 3000:3000 ml-bigdata-concepts
```

## 📁 Estructura del proyecto

```
ml_bigdata_concepts/
├── public/                     # Recursos estáticos
├── src/
│   ├── app/
│   │   ├── globals.css         # Estilos globales (Tailwind)
│   │   ├── layout.tsx          # Layout raíz
│   │   └── page.tsx            # Página principal (búsqueda, filtros, grid)
│   ├── components/
│   │   ├── ConceptCard.tsx     # Tarjeta de concepto
│   │   └── exportPdf.ts        # Lógica de exportación a PDF (jsPDF)
│   ├── data/
│   │   └── concepts.ts         # Base de datos de conceptos (estática)
│   └── types/
│       └── concept.ts          # Tipos TypeScript
├── Dockerfile                  # Imagen multi-stage para producción
├── docker-compose.yml          # Orquestación del contenedor
├── next.config.js              # Configuración Next.js (output standalone)
├── tailwind.config.ts          # Configuración Tailwind
├── tsconfig.json               # Configuración TypeScript
├── package.json
└── README.md
```

## 🧩 Cómo añadir o editar conceptos

Edita `src/data/concepts.ts` y añade un objeto al array `concepts`:

```ts
{
  id: 'mi-concepto',
  name: 'Mi Concepto',
  category: 'ml', // 'ml' | 'bigdata' | 'preprocesamiento' | 'metricas' | 'correlacion'
  shortDefinition: 'Definición breve de una línea.',
  description: 'Definición completa y detallada del concepto.',
  tags: ['etiqueta1', 'etiqueta2'],
}
```

Los nuevos conceptos aparecerán automáticamente en la búsqueda, los filtros y la exportación a PDF.

## 📄 Licencia

Proyecto educativo de uso libre.
