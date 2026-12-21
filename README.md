# Unspoken

Unspoken is een webapplicatie waarop gebruikers anoniem hun
gedachten kunnen delen. Dit project is ontwikkeld voor het
opleidingsonderdeel Cloudsystemen.

## Functionaliteiten

- Anoniem gedachten plaatsen en bekijken.
- Gedachten indelen in categorieën: Life, Dreams, Regrets en Love.
- Gedachten permanent opslaan in MongoDB.
- De gezondheid en versie van de applicatie controleren.

## Technologieën

- Node.js
- TypeScript
- Express
- EJS
- MongoDB
- Docker en Docker Compose
- Caddy
- GitHub Actions
- Docker Hub
- Microsoft Azure
- Grafana Alloy en Grafana Cloud

## Lokaal opstarten

Zorg dat Docker en Docker Compose geïnstalleerd zijn.

Clone de repository:

```bash
git clone https://github.com/PlkooS/unspoken.git
cd unspoken
```

Maak een `.env`-bestand aan op basis van `.env.example`
en vul een gebruikersnaam en wachtwoord voor MongoDB in.

Start de containers:

```bash
docker compose up -d --build --wait
```

De applicatie is bereikbaar via https://localhost.
Caddy gebruikt lokaal een eigen certificaatautoriteit.
Het certificaat moet lokaal vertrouwd worden.

Controleer de containers:

```bash
docker compose ps
```

Stop de containers:

```bash
docker compose down
```

De gegevens blijven bewaard in het Docker-volume `mongo-data`.

## API-endpoints

| Methode | Endpoint | Beschrijving |
| --- | --- | --- |
| GET | /api/thoughts | Gedachten ophalen |
| POST | /api/thoughts | Een gedachte toevoegen |
| GET | /api/health | Applicatie en database controleren |
| GET | /api/version | Versie, buildtijd en opstarttijd ophalen |

## Docker

De applicatie en database hebben elk een eigen Docker-image.
De applicatie-image gebruikt een multi-stage build en draait
zonder rootrechten.

De database wordt bij de eerste initialisatie voorzien van
een schema en testgegevens.

Caddy zorgt voor HTTPS en fungeert als reverse proxy.
De applicatie en database zijn niet rechtstreeks bereikbaar
van buitenaf.

## GitHub Actions

Het project gebruikt drie workflows:

- Check: controleert pull requests, test de applicatie en
  voert beveiligingsscans uit.
- Publish: bouwt en publiceert de images op Docker Hub.
- Deploy: rolt een gekozen versie uit op de VPS.

De gepubliceerde images gebruiken een commit-hash of een
versienummer als tag. De tags zijn immutable en kunnen
niet overschreven worden.

## Deployment

De applicatie draait op een Ubuntu VPS bij Microsoft Azure.

De deployment gebeurt via GitHub Actions en SSH.
De VPS haalt de bestaande images op van Docker Hub.
Er worden geen applicatie-images gebouwd op de VPS.

Een rollback is mogelijk door een eerder gepubliceerde
versie opnieuw te deployen.

Gevoelige gegevens worden bewaard in GitHub Secrets
en staan niet in de repository.

## Monitoring

Grafana Alloy verzamelt statistieken van de VPS en de
Docker-containers en stuurt deze naar Grafana Cloud.

Het dashboard toont:

- CPU-gebruik van de VPS.
- RAM-gebruik van de VPS.
- Beschikbare schijfruimte.
- CPU-gebruik per container.
- RAM-gebruik per container.
- Aantal actieve containers.

## Links

- Website: https://unspoken.spaincentral.cloudapp.azure.com
- Health: https://unspoken.spaincentral.cloudapp.azure.com/api/health
- Versie: https://unspoken.spaincentral.cloudapp.azure.com/api/version
- Docker Hub applicatie: https://hub.docker.com/r/plkoos/unspoken
- Docker Hub database: https://hub.docker.com/r/plkoos/unspoken-db

## Gebruik van AI

Ik heb AI gebruikt om foutmeldingen te analyseren en
technische keuzes beter te begrijpen, ook bij het configureren van Docker en GitHub Actions.