CREATE TABLE IF NOT EXISTS policy (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    year INT NOT NULL,
    name VARCHAR(50) NOT NULL,
    description TEXT NOT NULL,
    meaning TEXT NOT NULL,
    operating_profit_change INT NOT NULL,
    interest_cost_change INT NOT NULL,
    side_effect_type VARCHAR(20) NOT NULL,
    side_effect_value INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS game_result (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    session_id VARCHAR(36) NOT NULL,
    result_type VARCHAR(10) NOT NULL,
    final_icr DOUBLE NOT NULL,
    year1_policy_id BIGINT NOT NULL,
    year2_policy_id BIGINT NOT NULL,
    year3_policy_id BIGINT NOT NULL,
    year1_mini_result VARCHAR(10) NOT NULL,
    year2_mini_result VARCHAR(10) NOT NULL,
    year3_mini_result VARCHAR(10) NOT NULL,
    year1_icr DOUBLE NOT NULL,
    year2_icr DOUBLE NOT NULL,
    year3_icr DOUBLE NOT NULL,
    year1_operating_profit INT NOT NULL,
    year2_operating_profit INT NOT NULL,
    year3_operating_profit INT NOT NULL,
    year1_interest_cost INT NOT NULL,
    year2_interest_cost INT NOT NULL,
    year3_interest_cost INT NOT NULL,
    commentary TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_game_result_year1_policy FOREIGN KEY (year1_policy_id) REFERENCES policy(id),
    CONSTRAINT fk_game_result_year2_policy FOREIGN KEY (year2_policy_id) REFERENCES policy(id),
    CONSTRAINT fk_game_result_year3_policy FOREIGN KEY (year3_policy_id) REFERENCES policy(id)
);
