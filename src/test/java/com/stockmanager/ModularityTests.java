package com.stockmanager;

import org.junit.jupiter.api.Test;
import org.springframework.modulith.core.ApplicationModules;

class ModularityTests {

    @Test
    void verifyModuleBoundaries() {
        var modules = ApplicationModules.of(StockManagerApplication.class);
        modules.verify();
    }
}
