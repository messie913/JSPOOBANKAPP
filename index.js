class bankAccount {
  constructor(name, accountNumber, solde) {
    this.name = name;
    this.accountNumber = accountNumber;
    this.solde = solde;
    this.balance = 0;
  }
  addFunds(amount) {
    return (this.solde += amount);
  }
  withdrawFunds(amount) {
    return (this.solde -= amount);
  }
  loanFunds(amount) {
    return console.log(
      "Votre de demande de prêt de : " + amount + " est en cours de traitement",
    );
  }
}

bankAccount.prototype.getDate = function () {
  let date = new Date();
  //   return date.toISOString().split("T")[0];
  return date.toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};
const Utils = {
  displayName() {
    nameF.textContent = compteLM.name;
  },
  displayAccountInfo() {
    nameBank.textContent = compteLM.name;
    accountNum.textContent = compteLM.accountNumber;
    bankSold.textContent = compteLM.solde + " $";
  },
  showForms() {
    let btnFunds = document.querySelectorAll("ul li button");
    const createcard = (text, id) => {
      let content = document.getElementById("content");

      console.log(content);
      content.innerHTML = `
            <div class="card">
                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-x-lg" viewBox="0 0 16 16">
                <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z"/>
                </svg>
                <form action="">
                    <label for="amount">Entrer le montant :</label>
                    <input type="text" id="amount" />
                    <input type="submit" value="${text}" id="${id}"/>
                    <small id="message"></small>
                </form>
            </div>
    `;
      let closeBtn = document.querySelector(".card svg");
      let btnHandSubmit = document.querySelector("input[type='text']");
      let form = document.querySelector("form");
      console.log(closeBtn, btnHandSubmit, form);
      closeBtn.addEventListener("click", (e) => {
        console.log("fermer card");
        // content.style.visibility = "hidden";
      });
      btnHandSubmit.addEventListener("input", (e) => {
        console.log(e.target.value);
      });
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        let idForm = e.target[1].id;
        let message = document.getElementById("message");
        let amount = parseInt(e.target[0].value);
        console.log(amount);
        const updateData = (mess) => {
          message.textContent = mess;
          setTimeout(() => {
            message.textContent = "";
          }, 5000);
          this.displayAccountInfo();
          btnHandSubmit.value = "";
        };

        if (idForm == "add" && !isNaN(amount)) {
          compteLM.addFunds(amount);
          console.log("fond ajouté");
          updateData("fond ajouté");
        } else if (idForm == "withdraw" && !isNaN(amount)) {
          compteLM.withdrawFunds(amount);
          updateData("fonds retiré");
        } else if (idForm == "loan" && !isNaN(amount)) {
          compteLM.loanFunds(amount);
          updateData(
            "Votre de demande de prêt de : " +
              amount +
              " est en cours de traitement",
          );
        } else {
          alert("Veuillez ajouter un nombre");
        }
      });
    };
    console.log(btnFunds);
    btnFunds.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        switch (e.target.id) {
          case "addBtn":
            console.log("add");
            createcard("Ajouter", "add");
            break;
          case "withdrawBtn":
            console.log("Withdraw");
            createcard("Retirer", "withdraw");
            break;
          case "loanBtn":
            console.log("Loan");
            createcard("Demander prêt", "loan");
            break;
          default:
            break;
        }
      });
    });
  },
};
const compteLM = new bankAccount("Messie LM", "CA00010", 150);
let closeBtn = document.querySelector(".card svg");
console.log(closeBtn);

// console.log(compteLM.addFunds(20));
// console.log(compteLM.withdrawFunds(26));

console.log(compteLM);
Utils.displayName();
Utils.displayAccountInfo();
Utils.showForms();
