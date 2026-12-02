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
                        menu: "Menu",
                        toggle_theme: "Switch theme",
                        top_up_balance: "Top up balance",
                        coming_soon: "Coming soon",

                        home: "Home",
                        login: "Login",
                        register: "Register",
                        logout: "Logout",
                    },
                    nav: {
                        free_wheel: "Free wheel",
                        favorites: "Favorite games",
                    },
                    home: {
                        bonus: "Bonus",
                        of_deposit: "of deposit",
                        top_up_now: "Top up now",
                        popular_title: "Popular titles",
                        popular_subtitle: "Our most popular games",
                        play_now: "Play now",
                        suggested_games: "Suggested games",
                    },
                    dashboards: {
                        return_to_main_page: "Return to Main Page",
                    },
                    user_dashboard: {
                        panel_name: "User Dashboard",
                        top_up: "Top up",
                        top_up_soon:
                            "Top-ups are coming soon. AnetaCoin is virtual currency.",
                        saved: "Profile updated.",
                        update_info: "Update your data:",
                        update_button: "Update",
                        update_data: "Edit profile",
                        sign_out_everywhere: "Sign out on all devices",
                        sign_out_everywhere_hint:
                            "Ends every session of your account, including this one.",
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
                        current_balance: "Current balance",
                        balance: "Balance",
                        ban_user: "Ban user",
                        lift_ban: "Lift ban",
                        ban_reason: "Reason",
                        ban_duration: "Duration",
                        duration_1: "1 hour",
                        duration_24: "1 day",
                        duration_168: "7 days",
                        duration_720: "30 days",
                        duration_permanent: "Permanent",
                        banned_until: "Banned until",
                        banned_permanently: "Banned permanently",
                        not_banned: "Not banned",
                        last_24h: "Last 24 hours",
                        players: "Players",
                        new_players_one: "{{count}} new today",
                        new_players_other: "{{count}} new today",
                        active_bans: "Active bans",
                        rounds: "Rounds",
                        wins_one: "{{count}} win",
                        wins_other: "{{count}} wins",
                        house_profit: "House profit",
                        wagered_paid: "{{wagered}} wagered, {{paid}} paid out",
                        no_active_bans: "Nobody is banned right now.",
                        all_time: "All time",
                        wagered: "Wagered",
                        paid_out: "Paid out",
                        new_balance: "New balance",
                        save: "Save",
                        search_players: "Search by name or e-mail",
                        no_players: "No players found.",
                        admin: "Admin",
                        banned: "Banned",
                        previous: "Previous",
                        next: "Next",
                        page_of: "Page {{page}} of {{pages}}",
                        details: "Details",
                        select_player:
                            "Select a player to manage their balance and bans.",
                    },
                    dashboard: {
                        greeting: "Hello, {{name}}",
                        member_since: "Member since {{date}}",
                        balance: "Balance",
                        coins: "AnetaCoin",
                        rounds_played: "Rounds played",
                        win_rate: "Win rate",
                        net_result: "Net result",
                        recent_rounds: "Recent rounds",
                        no_rounds:
                            "No rounds yet. Play a game and it will show up here.",
                        profile: "Profile",
                        edit_profile: "Edit profile",
                        play_now: "Play now",
                        retry: "Try again",
                        bet: "Bet",
                        result: "Result",
                    },
                    ban_notice: {
                        title: "Your account is banned",
                        reason: "Reason",
                        until: "Until",
                        permanent: "This ban does not expire.",
                        dismiss: "Dismiss",
                    },
                    forms: {
                        username: "Username",
                        submit: "Submit",
                        passwords_do_not_match: "Passwords do not match.",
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
                        poker: { name: "Poker" },
                        text: "Games:",
                        won: "You won",
                        lost: "You lost",
                        not_enough_balance: "Not enough balance!",
                        not_connected:
                            "Connecting to the casino… try again in a moment.",
                        connection_lost:
                            "Connection lost. Check your balance and try again.",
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
                        demo_notice:
                            "Demo project: AnetaCoin is virtual currency, no real money is involved.",
                        tagline: "Spin, roll and win AnetaCoin.",
                        contact: { text: "Contact", source: "Source code" },
                        games: { text: "Games" },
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
                        menu: "Menu",
                        toggle_theme: "Zmień motyw",
                        top_up_balance: "Doładuj saldo",
                        coming_soon: "Wkrótce",

                        home: "Strona Główna",
                        login: "Zaloguj się",
                        register: "Zarejestruj się",
                        logout: "Wyloguj się",
                    },
                    nav: {
                        free_wheel: "Darmowe koło",
                        favorites: "Ulubione gry",
                    },
                    home: {
                        bonus: "Bonus",
                        of_deposit: "depozytu",
                        top_up_now: "Doładuj teraz",
                        popular_title: "Popularne tytuły",
                        popular_subtitle: "Najpopularniejsze tytuły",
                        play_now: "Zagraj teraz",
                        suggested_games: "Proponowane gry",
                    },
                    dashboards: {
                        return_to_main_page: "Powrót na Stronę Główną",
                    },
                    user_dashboard: {
                        panel_name: "Panel Użytkownika",
                        top_up: "Doładuj konto",
                        top_up_soon:
                            "Doładowania już wkrótce. AnetaCoin to waluta wirtualna.",
                        saved: "Profil zaktualizowany.",
                        update_info: "Zaaktualizuj swoje dane:",
                        update_button: "Zaaktualizuj",
                        update_data: "Edytuj profil",
                        sign_out_everywhere:
                            "Wyloguj na wszystkich urządzeniach",
                        sign_out_everywhere_hint:
                            "Kończy wszystkie sesje Twojego konta, także tę.",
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
                        current_balance: "Aktualne saldo",
                        balance: "Saldo",
                        ban_user: "Zbanuj użytkownika",
                        lift_ban: "Zdejmij bana",
                        ban_reason: "Powód",
                        ban_duration: "Czas trwania",
                        duration_1: "1 godzina",
                        duration_24: "1 dzień",
                        duration_168: "7 dni",
                        duration_720: "30 dni",
                        duration_permanent: "Na stałe",
                        banned_until: "Zbanowany do",
                        banned_permanently: "Zbanowany na stałe",
                        not_banned: "Brak bana",
                        last_24h: "Ostatnie 24 godziny",
                        players: "Gracze",
                        new_players_one: "{{count}} nowy dzisiaj",
                        new_players_few: "{{count}} nowych dzisiaj",
                        new_players_many: "{{count}} nowych dzisiaj",
                        new_players_other: "{{count}} nowych dzisiaj",
                        active_bans: "Aktywne bany",
                        rounds: "Rundy",
                        wins_one: "{{count}} wygrana",
                        wins_few: "{{count}} wygrane",
                        wins_many: "{{count}} wygranych",
                        wins_other: "{{count}} wygranych",
                        house_profit: "Zysk kasyna",
                        wagered_paid:
                            "Postawiono {{wagered}}, wypłacono {{paid}}",
                        no_active_bans: "Nikt nie jest teraz zbanowany.",
                        all_time: "Od początku",
                        wagered: "Postawiono",
                        paid_out: "Wypłacono",
                        new_balance: "Nowe saldo",
                        save: "Zapisz",
                        search_players: "Szukaj po nazwie lub e-mailu",
                        no_players: "Nie znaleziono graczy.",
                        admin: "Admin",
                        banned: "Zbanowany",
                        previous: "Poprzednia",
                        next: "Następna",
                        page_of: "Strona {{page}} z {{pages}}",
                        details: "Szczegóły",
                        select_player:
                            "Wybierz gracza, aby zarządzać jego saldem i banami.",
                    },
                    dashboard: {
                        greeting: "Cześć, {{name}}",
                        member_since: "Konto od {{date}}",
                        balance: "Saldo",
                        coins: "AnetaCoin",
                        rounds_played: "Rozegrane rundy",
                        win_rate: "Skuteczność",
                        net_result: "Wynik netto",
                        recent_rounds: "Ostatnie rundy",
                        no_rounds:
                            "Brak rund. Zagraj w grę, a pojawi się tutaj.",
                        profile: "Profil",
                        edit_profile: "Edytuj profil",
                        play_now: "Zagraj teraz",
                        retry: "Spróbuj ponownie",
                        bet: "Stawka",
                        result: "Wynik",
                    },
                    ban_notice: {
                        title: "Twoje konto jest zbanowane",
                        reason: "Powód",
                        until: "Do",
                        permanent: "Ten ban nie wygasa.",
                        dismiss: "Zamknij",
                    },
                    forms: {
                        username: "Nazwa użytkownika",
                        submit: "Wyślij",
                        passwords_do_not_match: "Hasła nie są takie same.",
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
                        poker: { name: "Poker" },
                        text: "Gry:",
                        won: "Wygrałeś",
                        lost: "Przegrałeś",
                        not_enough_balance: "Za mało środków!",
                        not_connected: "Łączenie z kasynem… spróbuj za chwilę.",
                        connection_lost:
                            "Utracono połączenie. Sprawdź saldo i spróbuj ponownie.",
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
                        demo_notice:
                            "Projekt demonstracyjny: AnetaCoin to waluta wirtualna, nie dotyczy prawdziwych pieniędzy.",
                        tagline: "Zakręć, rzuć i wygrywaj AnetaCoin.",
                        contact: { text: "Kontakt", source: "Kod źródłowy" },
                        games: { text: "Gry" },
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
