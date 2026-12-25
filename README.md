# hw05-delivery
PS C:\Users\Nini\Desktop\10X\hw05-delivery> node delivery.js
Your order total is 48, Delivery fee is 6. Total payment is 54.
PS C:\Users\Nini\Desktop\10X\hw05-delivery> node delivery.js
Your order total is 30. Delivery is FREE!
PS C:\Users\Nini\Desktop\10X\hw05-delivery> node delivery.js
Your order total is 70. Delivery is FREE!
PS C:\Users\Nini\Desktop\10X\hw05-delivery> node delivery.js
Your order total is 42, Delivery fee is 8. Total payment is 50.
PS C:\Users\Nini\Desktop\10X\hw05-delivery> 

Errores:
ReferenceError – fasle დავწერე false-ის ნაცვლად.
PS C:\Users\Nini\Desktop\10X\hw05-delivery> node delivery.js
C:\Users\Nini\Desktop\10X\hw05-delivery\delivery.js:19
let isFreedelivery = fasle;
                     ^

ReferenceError: fasle is not defined
    at Object.<anonymous> (C:\Users\Nini\Desktop\10X\hw05-delivery\delivery.js:19:22)
    at Module._compile (node:internal/modules/cjs/loader:1968:14)
    at Object..js (node:internal/modules/cjs/loader:2108:10)
    at Module.load (node:internal/modules/cjs/loader:1690:32)
    at Module._load (node:internal/modules/cjs/loader:1480:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:173:5)
    at node:internal/main/run_main_module:33:47

Template Literal-ის შეცდომა – გამოვიყენე ჩვეულებრივი ბრჭყალები Backtick-ის ნაცვლად, რის გამოც ცვლადები ტექსტად დაიბეჭდა.
PS C:\Users\Nini\Desktop\10X\hw05-delivery> node delivery.js
Your order total is ${orderTotal}, Delivery free is ${deliveryFee}. Total payment is ${orderTotal+deliveryFee}.

ეს შეცდომა ნიშნავს, რომ ერთი და იგივე ცვლადი ორჯერ მაქვს გამოცხადებული. შეცდომა არის SyntaxError. const – ცვლადი ერთხელ ცხადდება და მისი მნიშვნელობის შეცვლა არ შეიძლება. 
 C:\Users\Nini\Desktop\10X\hw05-delivery> node delivery.js
C:\Users\Nini\Desktop\10X\hw05-delivery\delivery.js:14
const orderTotal = 30;
      ^

SyntaxError: Identifier 'orderTotal' has already been declared
    at wrapSafe (node:internal/modules/cjs/loader:1900:18)
    at Module._compile (node:internal/modules/cjs/loader:1942:20)
    at Object..js (node:internal/modules/cjs/loader:2108:10)
    at Module.load (node:internal/modules/cjs/loader:1690:32)
    at Module._load (node:internal/modules/cjs/loader:1480:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:173:5)
    at node:internal/main/run_main_module:33:47
