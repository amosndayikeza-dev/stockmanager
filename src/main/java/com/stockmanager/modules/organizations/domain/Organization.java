package com.stockmanager.modules.organizations.domain;

import com.stockmanager.shared.persistence.BaseEntity;
import jakarta.persistence.*;

@Entity
@Table(name = "organizations")
public class Organization extends BaseEntity {

    @Column(nullable = false, length = 150)
    private String name;

    @Column(name = "legal_identifier", length = 50)
    private String legalIdentifier;

    @Column(name = "address_line1", length = 255)
    private String addressLine1;

    @Column(name = "postal_code", length = 20)
    private String postalCode;

    @Column(length = 100)
    private String city;

    @Column(name = "country_code", nullable = false, length = 3)
    private String countryCode = "FRA";

    @Column(length = 30)
    private String phone;

    @Column(nullable = false, length = 3)
    private String currency = "EUR";

    protected Organization() {}

    public Organization(String name, String legalIdentifier, String city, String countryCode, String currency) {
        this.name = name;
        this.legalIdentifier = legalIdentifier;
        this.city = city;
        this.countryCode = countryCode;
        this.currency = currency;
    }

    public String getName() { return name; }
    public String getLegalIdentifier() { return legalIdentifier; }
    public String getAddressLine1() { return addressLine1; }
    public String getPostalCode() { return postalCode; }
    public String getCity() { return city; }
    public String getCountryCode() { return countryCode; }
    public String getPhone() { return phone; }
    public String getCurrency() { return currency; }

}
