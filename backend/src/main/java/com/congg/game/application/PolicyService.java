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
        
        // 중복 제거 (ID 기준)
        List<Policy> uniquePolicies = new ArrayList<>();
        for (Policy policy : policies) {
            boolean isDuplicate = false;
            for (Policy unique : uniquePolicies) {
                if (unique.getId().equals(policy.getId())) {
                    isDuplicate = true;
                    break;
                }
            }
            if (!isDuplicate) {
                uniquePolicies.add(policy);
            }
        }
        
        if (uniquePolicies.size() < 3) {
            throw new ApiException(ErrorCode.POLICY_NOT_FOUND);
        }
        
        Collections.shuffle(uniquePolicies);
        return uniquePolicies.subList(0, 3);
    }
}
