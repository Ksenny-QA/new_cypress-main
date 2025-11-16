describe('Проверка авторизации', function () {

   it('Позитивный кейс авторизации. Верный пароль и верный логин', function () {
        cy.visit('https://login.qa.studio/'); // Зашли на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); //Проверяю цвет кнопки "Забыли пароль?"


        cy.get('#mail').type('german@dolnikov.ru'); // Ввели верный логин
        cy.get('#pass').type('qa_one_love1'); // Ввели верный пароль
        cy.get('#loginButton').click(); // Нажала кнопку "Войти"

        cy.wait(3000)

        cy.get('#messageHeader').contains('Авторизация прошла успешно'); // Проверяю, что после авторизации вижу текст
        cy.get('#messageHeader').should('be.visible'); // Текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Проверяю, что крестик есть и он виден для пользователя

    })

         it('Восстановление пароля', function () {
        cy.visit('https://login.qa.studio/'); // Зашли на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); //Проверяю цвет кнопки "Забыли пароль?"

        cy.get('#forgotEmailButton').click(); //Нажимаю кнопку "Забыли пароль?"
        cy.get('#mailForgot').type('german@dolnikov.ru'); // Ввожу e-mail
        cy.get('#restoreEmailButton').click(); // Нажимаю кнопку "Отправить код"
        cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail'); //Проверяю что есть текст
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');// Проверяю, что крестик есть и он виден для пользователя
    })

     it('Негативный кейс авторизации. Неверный пароль и верный логин', function () {
        cy.visit('https://login.qa.studio/'); // Зашли на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); //Проверяю цвет кнопки "Забыли пароль?"


        cy.get('#mail').type('german@dolnikov.ru'); // Ввели верный логин
        cy.get('#pass').type('qa_one_love123'); // Ввели неверный пароль
        cy.get('#loginButton').click(); // Нажала кнопку "Войти"

        cy.wait(3000)

        cy.get('#messageHeader').contains('Такого логина или пароля нет'); // Проверяю, что после авторизации вижу текст
        cy.get('#messageHeader').should('be.visible'); // Текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Проверяю, что крестик есть и он виден для пользователя

    })

       it('Негативный кейс авторизации. Верный пароль и неверный логин', function () {
        cy.visit('https://login.qa.studio/'); // Зашли на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); //Проверяю цвет кнопки "Забыли пароль?"


        cy.get('#mail').type('germa@dolnikov.ru'); // Ввели верный логин
        cy.get('#pass').type('qa_one_love1'); // Ввели неверный пароль
        cy.get('#loginButton').click(); // Нажала кнопку "Войти"

        cy.wait(3000)

        cy.get('#messageHeader').contains('Такого логина или пароля нет'); // Проверяю, что после авторизации вижу текст
        cy.get('#messageHeader').should('be.visible'); // Текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Проверяю, что крестик есть и он виден для пользователя

    })


      it('Негативный кейс валидации', function () {
        cy.visit('https://login.qa.studio/'); // Зашли на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); //Проверяю цвет кнопки "Забыли пароль?"


        cy.get('#mail').type('germandolnikov.ru'); //Ввожу логин без "@"
        cy.get('#pass').type('iLoveqastudio'); //Ввожу верный пароль
        cy.get('#loginButton').click(); //Нажимаю "Войти"


        cy.get('#messageHeader').should('be.visible'); //Проверяю, что текст виден пользователю
        cy.get('#messageHeader').contains('Нужно исправить проблему валидации'); //Проверяю, что текст верный
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //Проверяю, что крестик есть и он виден для пользователя
    })

       it('Проверка на приведение к строчным буквам в логине', function () {
        cy.visit('https://login.qa.studio/'); // Зашли на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); //Проверяю цвет кнопки "Забыли пароль?"


        cy.get('#mail').type('GerMan@Dolnikov.ru'); // Ввели верный логин
        cy.get('#pass').type('qa_one_love1'); // Ввели верный пароль
        cy.get('#loginButton').click(); // Нажала кнопку "Войти"

        cy.wait(3000)

        cy.get('#messageHeader').contains('Авторизация прошла успешно'); // Проверяю, что после авторизации вижу текст
        cy.get('#messageHeader').should('be.visible'); // Текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Проверяю, что крестик есть и он виден для пользователя

    })

})