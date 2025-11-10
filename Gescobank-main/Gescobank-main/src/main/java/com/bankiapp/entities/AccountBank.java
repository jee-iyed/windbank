package com.bankiapp.entities;

import com.bankiapp.enums.AccountStatus;
import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Data;

import java.io.Serial;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.Collection;
import java.util.Date;

@Entity
@Data
@Inheritance(strategy = InheritanceType.SINGLE_TABLE)
@DiscriminatorColumn(name = "type", discriminatorType = DiscriminatorType.INTEGER)
@JsonIgnoreProperties({"hibernateLazyInitializer"})
public abstract class AccountBank implements Serializable {
    @Serial
    private static final long serialVersionUID = -8885817712041252438L;

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private long id;

    private String numCompte;
    private String devis;
    private double balance;
    private Date createdAt;

    @Enumerated(EnumType.STRING)
    private AccountStatus status;

    @ManyToOne
    @JoinColumn(name = "client_id")
    private Client client;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "created_by_employee_id")
    private Employee createdBy; // ✅ NOUVEAU champ ajouté

    @JsonBackReference
    @OneToMany(mappedBy = "compte")
    private Collection<Operation> operations = new ArrayList<>();
}
