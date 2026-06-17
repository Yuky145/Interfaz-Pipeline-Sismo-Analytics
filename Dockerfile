# ============================================================
# Dockerfile para Pipeline Sismico Interactivo con Mercury
# ============================================================
FROM python:3.10-slim-bookworm

# Variables de entorno
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1
ENV JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64
ENV PATH="${JAVA_HOME}/bin:${PATH}"

# Instalar dependencias del sistema
RUN apt-get update -qq && \
    apt-get install -y --no-install-recommends \
        build-essential \
        gcc \
        g++ \
        libffi-dev \
        libssl-dev \
        curl \
        wget \
        ca-certificates \
        openjdk-17-jdk && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/* /tmp/* /var/tmp/*

# Directorio de trabajo
WORKDIR /app

# Instalar dependencias Python
COPY requirements.txt /app/requirements.txt
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -r /app/requirements.txt

# Compilar cmdstan para Prophet (opcional)
RUN python -c "from cmdstanpy import install_cmdstan; install_cmdstan(overwrite=False)" 2>/dev/null || echo "CmdStan en runtime"

# Copiar el notebook
COPY Pipeline_Sismico_Interactive_Mercury.ipynb /app/

# Puerto Mercury
EXPOSE 8000

# Comando: SIN --verbose porque mercury requiere nivel de log
CMD ["mercury", "run", "Pipeline_Sismico_Interactive_Mercury.ipynb", "--host", "0.0.0.0", "--port", "8000"]
