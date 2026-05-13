package com.congg.game.domain;

import java.util.List;
import java.util.Optional;

public interface PolicyRepository {
    List<Policy> findByYearOrderById(int year);

    Optional<Policy> findById(Long id);

    List<Policy> findAllById(Iterable<Long> ids);
}
