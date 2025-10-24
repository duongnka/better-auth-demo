# Dockerfile
FROM node:20

# Install git, bash, and build tools
RUN apt-get update && apt-get install -y bash build-essential && rm -rf /var/lib/apt/lists/*

WORKDIR /workspace
SHELL ["/bin/bash", "-c"]
CMD ["bash"]
