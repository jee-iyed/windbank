package com.bankiapp.services;

import com.bankiapp.dto.CompteBancaireDTO;
import com.bankiapp.entities.AccountBank;
import com.bankiapp.entities.Client;
import com.bankiapp.entities.CompteCourant;
import com.bankiapp.entities.CompteEpargne;
import com.bankiapp.enums.AccountStatus;
import com.bankiapp.repositories.PersonRepository;
import com.bankiapp.repositories.CompteBancaireRepository;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class CompteBancaireServiceImpl implements CompteBancaireService {

    private final CompteBancaireRepository bancaireRepository;
    private final PersonRepository personRepository;
    private final EmailService emailService;

    public CompteBancaireServiceImpl(
            CompteBancaireRepository bancaireRepository,
            PersonRepository personRepository,
            EmailService emailService) {
        this.bancaireRepository = bancaireRepository;
        this.personRepository = personRepository;
        this.emailService = emailService;
    }

    @Override
    public void createCompte(CompteBancaireDTO dto) {
        Optional<?> personOpt = personRepository.findById(dto.getClientId());

        if (personOpt.isEmpty() || !(personOpt.get() instanceof Client)) {
            throw new RuntimeException("Le client avec l'ID donné n'existe pas ou n'est pas un client valide !");
        }

        Client client = (Client) personOpt.get();

        if (dto.getDecouvert() == 0 && dto.getTauxInteret() > 0) {
            CompteEpargne compteEpargne = new CompteEpargne();
            compteEpargne.setClient(client);
            compteEpargne.setCreatedAt(new Date());
            compteEpargne.setDevis("CFA");
            compteEpargne.setBalance(dto.getBalance());
            compteEpargne.setTauxInteret(dto.getTauxInteret());
            compteEpargne.setStatus(AccountStatus.ACTIVATED);
            compteEpargne.setNumCompte(generateAccountNumber(5));
            bancaireRepository.save(compteEpargne);

            sendCreationEmail(client);
        }

        if (dto.getTauxInteret() == 0 && dto.getDecouvert() > 0) {
            CompteCourant compteCourant = new CompteCourant();
            compteCourant.setClient(client);
            compteCourant.setBalance(dto.getBalance());
            compteCourant.setDevis("CFA");
            compteCourant.setCreatedAt(new Date());
            compteCourant.setDecouvert(dto.getDecouvert());
            compteCourant.setStatus(AccountStatus.ACTIVATED);
            compteCourant.setNumCompte(generateAccountNumber(5));
            bancaireRepository.save(compteCourant);

            sendCreationEmail(client);
        }
    }

    @Override
    public List<CompteCourant> findAllCompteCourant() {
        List<CompteCourant> l = new ArrayList<>();
        for (AccountBank c : bancaireRepository.findAll()) {
            if (c instanceof CompteCourant) l.add((CompteCourant) c);
        }
        return l;
    }

    @Override
    public List<CompteEpargne> findAllCompteEpargne() {
        List<CompteEpargne> l = new ArrayList<>();
        for (AccountBank c : bancaireRepository.findAll()) {
            if (c instanceof CompteEpargne) l.add((CompteEpargne) c);
        }
        return l;
    }

    @Override
    public CompteEpargne findCompteEpargne(String numCompte) {
        return bancaireRepository.findByNumCompte(numCompte)
                .filter(c -> c instanceof CompteEpargne)
                .map(c -> (CompteEpargne) c)
                .orElseThrow(() -> new RuntimeException("Ce compte épargne n'existe pas !"));
    }

    @Override
    public CompteCourant findCompteCourant(String numCompte) {
        return bancaireRepository.findByNumCompte(numCompte)
                .filter(c -> c instanceof CompteCourant)
                .map(c -> (CompteCourant) c)
                .orElseThrow(() -> new RuntimeException("Ce compte courant n'existe pas !"));
    }

    @Override
    public AccountBank suspendCompte(String numCompte) {
        Optional<AccountBank> compte = bancaireRepository.findByNumCompte(numCompte);
        if (compte.isPresent() && compte.get().getStatus().equals(AccountStatus.ACTIVATED)) {
            AccountBank c = compte.get();
            c.setStatus(AccountStatus.SUSPENDED);
            return bancaireRepository.save(c);
        }
        return null;
    }

    @Override
    public AccountBank activeCompte(String numCompte) {
        Optional<AccountBank> compte = bancaireRepository.findByNumCompte(numCompte);
        if (compte.isPresent() && compte.get().getStatus().equals(AccountStatus.SUSPENDED)) {
            AccountBank c = compte.get();
            c.setStatus(AccountStatus.ACTIVATED);
            return bancaireRepository.save(c);
        }
        return null;
    }

    @Override
    public List<AccountBank> findAllCompteClientById(long clientId) {
        List<AccountBank> comptesClient = new ArrayList<>();
        for (AccountBank c : bancaireRepository.findAll()) {
            if (c.getClient() != null && c.getClient().getId() == clientId) {
                comptesClient.add(c);
            }
        }
        return comptesClient;
    }

    @Override
    public List<AccountBank> findAllComptesCreatedByEmployeeById(long employeeId) {
        List<AccountBank> comptesCreatedByEmployee = new ArrayList<>();
        for (AccountBank c : bancaireRepository.findAll()) {
            // Option 1: If AccountBank has an Employee field for createdBy
            if (c.getCreatedBy() != null && c.getCreatedBy().getId() == employeeId) {
                comptesCreatedByEmployee.add(c);
            }

            // Option 2: If you store employeeId as a separate field
            // if (c.getCreatedByEmployeeId() != null && c.getCreatedByEmployeeId() == employeeId) {
            //     comptesCreatedByEmployee.add(c);
            // }

            // Option 3: If this functionality isn't implemented yet, return empty list
            // This prevents compilation errors while you decide on the implementation
        }
        return comptesCreatedByEmployee;
    }

    private static String generateAccountNumber(int n) {
        Random random = new Random();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 4; i++) sb.append("0");
        for (int i = 0; i < 4; i++) sb.append(random.nextInt(2));
        for (int i = 0; i < n; i++) sb.append(random.nextInt(10));
        return sb.toString();
    }

    private void sendCreationEmail(Client client) {
        emailService.sendNotificationEmail(
                client.getEmail(),
                "Notification - Création de Compte",
                "Bonjour cher client " + client.getFirstName() + " " + client.getLastName() + ",\n" +
                        "Votre compte a été créé avec succès.\n\n" +
                        "Voici vos identifiants provisoires :\n" +
                        "LOGIN : " + client.getEmail() + "\n" +
                        "Mot de passe : " + generateAccountNumber(6)
        );
    }
}