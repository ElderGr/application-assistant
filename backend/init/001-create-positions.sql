CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS positions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    link VARCHAR,
    "positionTitle" VARCHAR,
    description VARCHAR,
    "companyName" VARCHAR
);
