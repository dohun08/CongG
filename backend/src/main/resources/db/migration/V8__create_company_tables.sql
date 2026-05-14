CREATE TABLE company (
    corp_code   VARCHAR(8)   NOT NULL,
    corp_name   VARCHAR(100) NOT NULL,
    stock_code  VARCHAR(6),
    logo_url    VARCHAR(500),
    created_at  DATETIME     NOT NULL,
    PRIMARY KEY (corp_code)
);

CREATE TABLE company_financial (
    id                  BIGINT       NOT NULL AUTO_INCREMENT,
    corp_code           VARCHAR(8)   NOT NULL,
    year                INT          NOT NULL,
    operating_income    BIGINT       NOT NULL,
    interest_expense    BIGINT       NOT NULL,
    revenue             BIGINT       NOT NULL,
    current_assets      BIGINT       NOT NULL,
    current_liabilities BIGINT       NOT NULL,
    created_at          DATETIME     NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_corp_year (corp_code, year),
    FOREIGN KEY (corp_code) REFERENCES company(corp_code)
);
