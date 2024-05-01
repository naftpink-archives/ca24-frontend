import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// @ts-ignore
i18n.use(LanguageDetector)
    .use(initReactI18next)
    .init({
        detection: {
            order: [
                "querystring",
                "cookie",
                "localStorage",
                "sessionStorage",
                "navigator",
                "htmlTag",
                "path",
                "subdomain",
            ],
            lookupQuerystring: "lng",
            lookupCookie: "language",
            lookupLocalStorage: "lng",
            lookupSessionStorage: "lng",
            lookupFromPathIndex: 0,
            lookupFromSubdomainIndex: 0,
        },
        debug: process.env.NODE_ENV === "development",
        fallbackLng: "en",
        interpolation: {
            escapeValue: false,
        },
        resources: {
            en: {
                translation: {
                    main_dashboard: {
                        home: "Home",
                        login: "Login",
                        register: "Register",
                        logout: "Logout",
                    },
                    dashboards: {
                        return_to_main_page: "Return to Main Page",
                    },
                    user_dashboard: {
                        panel_name: "User Dashboard",
                        top_up: "Top up",
                        update_info: "Update your data:",
                        update_button: "Update",
                        update_data: "Edit profile",
                        username: "Username: ",
                        balance: "Balance: ",
                        email: "E-mail: ",
                        created_at: "Created at: ",
                        updated_at: "Updated at: ",
                    },
                    admin_dashboard: {
                        panel_name: "Admin Dashboard",
                        user_manager: "User Manager",
                        send_button: "Send!",
                    },
                    forms: {
                        username: "Username",
                        submit: "Submit",
                        email_address: "Email Address",
                        password: "Password",
                        repeat_password: "Repeat password",
                        text: "We'll never share your data with anyone else.",
                        server_responded: "Server responded with: ",
                    },
                    register_form: {
                        text: "Register Form",
                        button_text: "Sign up!",
                        user_created_successfully:
                            "Registration success! Redirect to login page in ",
                    },
                    login_form: {
                        text: "Login Form",
                        button_text: "Sign in!",
                        user_logged_successfully:
                            "Login success! Redirect to dashboard in ",
                    },
                    alert: {
                        close_button: "Close me",
                        show_alert: "Show Alert",
                    },
                    games: {
                        text: "Games:",
                        won: "You won",
                        lost: "You lost",
                        not_enough_balance: "Not enough balance!",
                        roulette: {
                            name: "Roulette",
                            betTypes: {
                                number: "Number",
                                black: "Black",
                                red: "Red",
                            },
                            betNumber: "Your bet number",
                            betAmount: "Your bet amount",
                        },
                        blackjack: {
                            name: "Blackjack",
                        },
                        bingo: {
                            name: "Bingo",
                        },
                        hash_dice: {
                            name: "Hash dice",
                            client_seed: "Client Seed",
                        },
                        play_button: "Play!",
                    },
                    footer: {
                        created_by: "Created by: ",
                        copyright:
                            "Copyright © 2023-2024 Aneta24. All Rights Reserved.",
                        contact: {
                            text: "Contact",
                            email: "Email",
                        },
                        games: {
                            text: "Games",
                            poker: "Poker",
                            roulette: "Roulette",
                        },
                    },
                    errors: {
                        common: {
                            error: "Error",
                        },
                        not_found: {
                            text: "Page not found! Please check if the URL is correct!",
                            title: "Page not found!",
                        },
                        access_denied: {
                            texts: {
                                text1: "Try to login",
                                text2: "here",
                                insufficient_permissions:
                                    "You don't have permission to access that website",
                            },
                            title: "Access Denied",
                        },
                        service_not_available: {
                            texts: {
                                text1: "Our service is currently unavailable",
                                text2: "We're sorry",
                            },
                            title: "Service Not Available",
                        },
                    },
                },
            },
            pl: {
                translation: {
                    main_dashboard: {
                        home: "Strona Główna",
                        login: "Zaloguj się",
                        register: "Zarejestruj się",
                        logout: "Wyloguj się",
                    },
                    dashboards: {
                        return_to_main_page: "Powrót na Stronę Główną",
                    },
                    user_dashboard: {
                        panel_name: "Panel Użytkownika",
                        top_up: "Doładuj konto",
                        update_info: "Zaaktualizuj swoje dane:",
                        update_button: "Zaaktualizuj",
                        update_data: "Edytuj profil",
                        username: "Nazwa użytkownika: ",
                        balance: "Balans: ",
                        email: "Adres email: ",
                        created_at: "Utworzony: ",
                        updated_at: "Aktualizowany: ",
                    },
                    admin_dashboard: {
                        panel_name: "Panel Admina",
                        user_manager: "Zarządzanie Użytkownikami",
                        send_button: "Wyślij!",
                    },
                    forms: {
                        username: "Nazwa użytkownika",
                        submit: "Wyślij",
                        email_address: "Adres Email",
                        password: "Hasło",
                        repeat_password: "Powtórz hasło",
                        text: "Nigdy nie udostępnimy twoich danych nikomu.",
                        server_responded: "Serwer wysłał odpowiedź: ",
                    },
                    register_form: {
                        text: "Formularz Rejestracji",
                        button_text: "Zarejestruj się!",
                        user_created_successfully:
                            "Rejestracja udana! Przekierowanie na stronę logowania za ",
                    },
                    login_form: {
                        text: "Formularz Logowania",
                        button_text: "Zaloguj się!",
                        user_logged_successfully:
                            "Logowanie się powiodło! Przekierowanie do dashboardu za ",
                    },
                    alert: {
                        close_button: "Zamknij",
                        show_alert: "Pokaż Wiadomość",
                    },
                    games: {
                        text: "Gry:",
                        won: "Wygrałeś",
                        lost: "Przegrałeś",
                        not_enough_balance: "Za mało środków!",
                        roulette: {
                            name: "Ruletka",
                            betTypes: {
                                number: "Numer",
                                black: "Czarne",
                                red: "Czerwone",
                            },
                            betNumber: "Liczba",
                            betAmount: "Kwota",
                        },
                        blackjack: {
                            name: "Oczko",
                        },
                        bingo: {
                            name: "Bingo",
                        },
                        hash_dice: {
                            name: "Rzut kością",
                        },
                        play_button: "Zagraj!",
                    },
                    footer: {
                        created_by: "Stworzone przez: ",
                        copyright:
                            "Copyright © 2023-2024 Aneta24. Wszelkie prawa zastrzeżone.",
                        contact: {
                            text: "Kontakt",
                            email: "Adres e-mail",
                        },
                        games: {
                            text: "Gry",
                            poker: "Poker",
                            roulette: "Ruletka",
                        },
                    },
                    errors: {
                        common: {
                            error: "Błąd",
                        },
                        not_found: {
                            text: "Strona nie została znaleziona! Proszę upewnij się, że adres URL jest prawidłowy!",
                            title: "Strona nie została znaleziona!",
                        },
                        access_denied: {
                            texts: {
                                text1: "Spróbuj się zalogować",
                                text2: "tutaj",
                                insufficient_permissions:
                                    "Nie masz uprawnień, aby wejść na te stronę",
                            },
                            title: "Odmowa Dostępu",
                        },
                        service_not_available: {
                            texts: {
                                text1: "Nasze usługi są tymczasowo niedostępne",
                                text2: "Przepraszamy",
                            },
                            title: "Usługa niedostępna",
                        },
                    },
                },
            },
        },
    });

export default i18n;
