package com.congg.game.application;

import com.congg.game.domain.Policy;
import com.congg.game.domain.PolicyRepository;
import com.congg.global.exception.ApiException;
import com.congg.global.exception.ErrorCode;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class PolicyService {

    private final PolicyRepository policyRepository;

    public PolicyService(PolicyRepository policyRepository) {
        this.policyRepository = policyRepository;
    }

    public List<Policy> getPoliciesByYear(int year) {
        if (year < 1 || year > 3) {
            throw new ApiException(ErrorCode.INVALID_REQUEST);
        }
        List<Policy> policies = new ArrayList<>(policyRepository.findByYearOrderById(year));
        if (policies.isEmpty()) {
            throw new ApiException(ErrorCode.POLICY_NOT_FOUND);
        }
        Collections.shuffle(policies);
        return policies.subList(0, Math.min(3, policies.size()));
    }
}
