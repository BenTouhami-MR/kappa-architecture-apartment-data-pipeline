FROM bentouhamimr/spark-hadoop-clusters:latest

WORKDIR /app

# Installation des dépendances
COPY src/requirements.txt /app/
RUN pip install --no-cache-dir --break-system-packages -r requirements.txt

# Copie du code source
COPY src/ /app/

RUN chmod +x /app/*.py || true