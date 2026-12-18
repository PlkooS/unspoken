const database = db.getSiblingDB("unspoken");

database.createCollection("thoughts", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["text", "category", "createdAt"],
            properties: {
                text: { bsonType: "string" },
                category: { bsonType: "string" },
                createdAt: { bsonType: "date" }
            }
        }
    }
});

database.thoughts.insertMany([
    {
        text: "Freedom feels different when you've had to live without it.",
        category: "Life",
        createdAt: new Date()
    },
    {
        text: "I used to chase fast money. Now I'm trying to build something that lasts.",
        category: "Dreams",
        createdAt: new Date()
    },
    {
        text: "I spent years getting high to avoid dealing with who I had become.",
        category: "Regrets",
        createdAt: new Date()
    },
    {
        text: "We demanded loyalty from each other while neither of us knew how to be faithful.",
        category: "Love",
        createdAt: new Date()
    },
    {
        text: "Starting over is difficult when everyone remembers the person you're trying to leave behind.",
        category: "Life",
        createdAt: new Date()
    },
    {
        text: "One day I want my past to be a reminder of how far I've come.",
        category: "Dreams",
        createdAt: new Date()
    }
]);