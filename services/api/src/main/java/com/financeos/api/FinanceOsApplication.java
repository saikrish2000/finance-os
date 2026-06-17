package com.financeos.api;

import com.financeos.api.config.CorsProperties;
import com.financeos.api.security.jwt.JwtProperties;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;

@SpringBootApplication
@EnableConfigurationProperties({JwtProperties.class, CorsProperties.class})
public class FinanceOsApplication {

    public static void main(String[] args) {
        SpringApplication.run(FinanceOsApplication.class, args);
    }
}
