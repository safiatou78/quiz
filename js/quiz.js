
const loader = document.getElementById("loader");
const mainContent = document.getElementById("section-3-123");

const email = window.USER_INFO?.email;
const motDePasse = window.USER_INFO?.motDePasse;



  // pour les ressources en ligne au site magoeRevision
  const baseUrl = "https://magoerevision.com";
  const url = new URL(baseUrl + "/qcmIdentif_2_android.php");
  url.searchParams.append("E_Mail", email);
  url.searchParams.append("Mot_de_Passe", motDePasse);
  
  console.log("✅ URL construite :", url.toString());
  
  fetch(url)
    .then((res) => res.json())
    .then((dataJson) => {
      let idOperateur = dataJson.id;
      
      // pour les ressources sur magoe.fr
      const urlBase = "https://magoe.fr";
  
      // recuperation de l'id de l'ennoncer dynamiquement depuis l'url
      const params = new URLSearchParams(window.location.search);
      const id = params.get("id");
  
      if (!id) {
        alert("Aucun ID d'énoncé fourni !");
        throw new Error("ID requis");
      }
  
      // Génère un identifiant aléatoire à chaque chargement
      const randomPart = Math.floor(100000 + Math.random() * 900000); // 6 chiffres
      const uiEnonce = `${id}-${idOperateur}-${randomPart}`;
      console.log("uiEnonce", uiEnonce);
  
      console.log("exercices");
      fetch(baseUrl + `/api_json/searchExosQuest_json.php?id=${id}`)
        .then((response) => {
          if (!response.ok) throw new Error("HTTP erreur " + response.status);
          return response.json();
        })
        .then((data) => {
          const questions = data.dataEnonce.DataQuest.quest;
          // ✅ Récupérer le titre de l’énoncé
          const titreEnon = data.dataEnonce.titre;
           let titreEnonce = titreEnon.replace(
            /src=["'](?!https?:\/\/)([^"']+)["']/g,
            'src="https://magoerevision.com/$1"'
          );
          const enonce = data.dataEnonce.enoncee;
          const traiterSujet = data.dataEnonce.traite
          let traiterSujetCorrige = traiterSujet.replace(
            /src=["'](?!https?:\/\/)([^"']+)["']/g,
            'src="https://magoerevision.com/$1"'
          );
  
          // ✅ Modifier dynamiquement le contenu du H1
          const titreH1 = document.querySelector("#headline-99-127  .ct-span");
          if (titreH1) {
            titreH1.innerHTML = "Énoncé : " + titreEnonce;
          }
  
          // ✅ Modifier dynamiquement le contenu du H1
          const enonceeSpan = document.querySelector(
            "#text_block-1141-127  .ct-span"
          );
          if (enonceeSpan) {
            enonceeSpan.innerHTML = enonce;
          }
          const container = document.querySelector(".culturequizz__slides");
  
          if (!container) {
            console.error("Container .culturequizz__slides introuvable.");
            return;
          }
  
          container.innerHTML = "";
           let titreHTML = "";
    
  
          // 2. Slides des questions (cachées au départ)
  
          questions.forEach((q, index) => {
            const repKey = `rep_${q.id}`;
            const answers = data.dataEnonce.DataQuest[repKey] || [];
           
  
  
            let answersHTML = "";
  
            // 👉 Cas 1 : champ de texte à saisir
            if (answers.length === 1) {
              const valeurReponse = answers[0]?.label?.trim();
              const isNombre = valeurReponse && !isNaN(valeurReponse);
  
              if (isNombre) {
                // Si c'est un nombre
               
                answersHTML = `
                      <li class="quiz-answer" data-type="number" data-question-id="${q.id}" data-bonne-reponse="${valeurReponse}">
                        <div class="align">
                          <label class="labelSaisi" for="q${q.id}number">${q.label}</label>
                          <input 
                            type="number" 
                            id="q${q.id}number" 
                            name="q${q.id}_number" 
                            class="text-answer-input" 
                            style=" text-align: justify;"
                            placeholder="Ex : 12.34567" 
                            step="0.00001"
                          >
                        </div>
                        <div class="textBone" style="display: none; opacity:0;"><p style="font-weight: bold; color:#004624; text-align: center; justify-content: center">la bonne reponse est : ${valeurReponse}</p> </div>
                      </li>
                    `;
              } else {
                // Si c'est du texte
              
                answersHTML = `
                      <li class="quiz-answer" data-type="text" data-question-id="${q.id}" data-bonne-reponse="${valeurReponse}">
                        <div class="align">
                          <label class="labelSaisi" for="q${q.id}text">${q.label}</label>
                          <textarea 
                            id="q${q.id}text" 
                            name="q${q.id}_text" 
                            class="text-answer-input" 
                            style=" text-align: justify; borderColor: #004624;"
                            placeholder="Tapez votre réponse ici"
                            rows="3"
                          ></textarea>
                        </div>
                        <div class="textBone" style="display: none; opacity:0;"><p style="font-weight: bold; color:#004624; text-align: center; justify-content: center">la bonne reponse est : ${valeurReponse} </p></div>
                      </li>
                    `;
              }
              titreHTML = "";
            } else {
              // 👉 Cas 2 : choix multiples (radio ou checkbox selon le type)
             titreHTML = `<h2 class="culturequizz__slide__question">${q.label}</h2>`;
              const trueAnswers = answers.filter((a) => a.type === "Vraie");
  
              const isSingleChoice = trueAnswers.length === 1;
              const inputType = isSingleChoice ? "radio" : "checkbox";
  
              answersHTML = answers
                .map(
                  (a, i) => `
                        <li class="quiz-answer" data-type="${a.type}" data-question-id="${q.id}">
                          <input type="${inputType}" name="q${q.id}" id="q${q.id}a${i}" value="${a.id}">
                          <label for="q${q.id}a${i}">${a.label}</label>
                        </li>
                      `
                )
                .join("");
            }
  
            container.insertAdjacentHTML(
              "beforeend",
              `
                  <div class="culturequizz__slide" id="question${index}" style="display: none;">
                    <div class="innerslide">
                      <div class="quiznumberq">Question ${index + 1} / ${ questions.length }</div>
                        ${titreHTML}
                        <ul class="culturequizz__slide__answers">
                          ${answersHTML}
                        
                        </ul>
                        <div class="culturequizz__slide__result" >
                            <h3>Explications</h3>
                            <div class="full-response"><p></p></div>
                        </div>
                      </div>
                    <p class="culturequizz__slide__validate center" >
                      <a style="cursor: pointer; text-decoration: none;" class="button button--start button--quiz validate-btn" data-index="${index}">Valider</a>
                    </p>
                 
                  </div>
            `
            );
           
  
            ///sections des videos////
              const videoContainer = document.querySelector(
                "#_dynamic_list-1745-120316"
              );
              if (videoContainer) videoContainer.innerHTML = "";
              if (data.dataEnonce.videos && Array.isArray(data.dataEnonce.videos)) {
                data.dataEnonce.videos.forEach((video, index) => {
                  const imageVideoSrc =
                    video.imgSrc &&
                    video.imgSrc !== "" &&
                    /^https?:\/\/.+/.test(video.imgSrc)
                      ? video.imgSrc
                      : window.BASE_URL + "media/images/cours_en_preparation.jpg";
                  const videoHTML = `
                    <div class="quizslidediv" id="div_block-1746-120316-1">
                      <a class="ct-link fullwidth" href="${video.sourceFichier}" target="_blank">
                          <img alt="${video.titreFichier}" src="${imageVideoSrc}" class="ct-image border-full shadow-2 nolazy">
                          <div class="ct-text-block fullwidth">
                            <span class="ct-span">${video.titreFichier}</span>
                          </div>
                      </a>
                    </div>
                  `;
                  videoContainer.insertAdjacentHTML("beforeend", videoHTML);
                });
              }
              ///section des matieres
  
              const matiereContainer = document.querySelector(
                "#_dynamic_list-2317-120316"
              );
              if (matiereContainer) matiereContainer.innerHTML = "";
              if (data.dataEnonce.matiere && Array.isArray(data.dataEnonce.matiere)) {
                data.dataEnonce.matiere.forEach((matiere) => {
                  // Fallback si aucune image
                  const imageSrc =
                    matiere.imgSrc &&
                    matiere.imgSrc !== "" &&
                    /^https?:\/\/.+/.test(matiere.imgSrc)
                      ? matiere.imgSrc
                      : window.BASE_URL + "media/images/cours_en_preparation.jpg";
  
                  const matiereHTML = `
                        <div class="quizslidediv" id="div_block-1746-120316-1">
                          <a class="ct-link fullwidth" href="${baseUrl}/nosCours/matiere/?id=${matiere.idMatiere}" target="_self">
                            <img alt="${matiere.nomMatiere}" src="${imageSrc}" class="ct-image border-full shadow-2 nolazy">
                            <div class="ct-text-block fullwidth">
                              <span class="ct-span">${matiere.nomMatiere} - ${matiere.labelNiveau}</span>
                            </div>
                          </a>
                        </div>
                      `;
  
                  matiereContainer.insertAdjacentHTML("beforeend", matiereHTML);
                });
              }
              // section des boutons suivant et precedant
  
              const containerBoutons = document.querySelector(
                "#toolset_view-4298-120316"
              );
  
              if (containerBoutons) {
                let htmlBoutons = `<div class="sous-cat">`;
  
                if (data.dataEnonce_prev && data.dataEnonce_prev.id) {
                  htmlBoutons += `
                  <div>
                    <a class="btn-nav" href="${window.BASE_URL}?id=${data.dataEnonce_prev.id}">
                      ◀ Précédent
                    </a>
                  </div>`;
                }
  
                if (data.dataEnonce_next && data.dataEnonce_next.id) {
                  htmlBoutons += `
                  <div>
                    <a class="btn-nav" href="${window.BASE_URL}?id=${data.dataEnonce_next.id}">
                      Suivant ▶
                    </a>
                  </div>`;
                }
  
                htmlBoutons += `</div>`;
                containerBoutons.innerHTML = htmlBoutons;
              }
  
              // section des boutons de partage
  
            const unfo = document.querySelector(".ct-div-block.fullwidth.partage");

            // Vérifie si l'élément existe déjà avant d'en ajouter un nouveau
            if (unfo && !document.getElementById("div_block-138-127")) {
              const signalHTML = `
                <div id="div_block-138-127" class="ct-div-block">
                  <div id="signalpopup" class="ct-text-block signal-link">Une erreur ?</div>
                  <div id="fancy_icon-40-127" class="ct-fancy-icon">
                    <svg id="svg-fancy_icon-40-127">
                      <use xlink:href="#FontAwesomeicon-info-circle"></use>
                    </svg>
                  </div>
                </div>
              `;
              unfo.insertAdjacentHTML("beforeend", signalHTML);
            }

  
              // Injection du HTML du modal
  
              const modalHTML = `
                    <!-- Modal pour signaler une erreur -->
                   <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                      <div class="modal-dialog">
                        <div class="modal-content">
                          <div class="modal-header">
                            <h5 class="modal-title" id="exampleModalLabel">Envoyez nous l'erreur rencontrée </h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                          </div>
                          <div class="modal-body">
                            <form>
                              <div class="mb-3">
                                <label for="message-text" class="col-form-label">Messages:</label>
                                <textarea class="form-control" id="message-text"></textarea>
                              </div>
                            </form>
                          </div>
                          <div class="modal-footer">
                            
                            <button type="button" class="btn btn-success">Envoyer</button>
                          </div>
                        </div>
                      </div>
                    </div>
  
                    
                  
                    
  
  
  
                  `;
              document.body.insertAdjacentHTML("beforeend", modalHTML);
  
              // section utilisateurs
              const userContainer = document.querySelector(".story-bloc.slid");
              
  
              // Vérification que data.users existe
              if (userContainer) userContainer.innerHTML = "";
              if(data.dataEnonce.users && Array.isArray(data.dataEnonce.users)) {
                data.dataEnonce.users.forEach((user) => {
                  const formattedScore = user.sommeNote.toFixed(2);
                  const userHTML = `
                    <div class="ct-div-block story-div">
                      <a class="ct-link" title="${user.Prenom} ${user.Nom}" href="#" target="_self" rel="noopener">
                        <div class="ct-div-block story-div-img">
                          <div class="ct-div-block story-img" style="background-image:url(${urlBase}/magoeMembre/membre${user.id}_262.png);background-size: 100% 100%;">
                            <div class="story-new-tag"> Score ${formattedScore}</div>
                          </div>
                        </div>
                        <div class="ct-text-block story-text">
                          <span class="ct-span">${user.Prenom} ${user.Nom}</span>
                        </div>
                      </a>
                    </div>
                  `;
  
                  userContainer.insertAdjacentHTML("beforeend", userHTML);
                });
              }
  
              // sections des autres exercices
              const autreExo = document.querySelector(
                ".ct-div-block.other-game-block"
              );
              if (autreExo) autreExo.innerHTML = "";
              if ( 
                    data.dataEnonce.listeExos &&
                    Array.isArray(data.dataEnonce.listeExos)
              ) {
                data.dataEnonce.listeExos.forEach((exo) => {
                  const exoHtML = `
                        <a id="link-68-298824" class="ct-link shadow-1 other-games-v2" href="${window.BASE_URL}?id=${exo.id}" target="_self">
                            <div class="div-exo">
                              <img id="image-69-298824" alt="${exo.titre}" src="https://magoerevision.com/img/exos/exos_default.png" class="ct-image nolazy" />
                              <div id="text_block-70-298824" class="ct-text-block other-games-title">${exo.titre}</div>
                            </div>
                        </a
        
        
                  `;
                  autreExo.insertAdjacentHTML("beforeend", exoHtML);
                });
              }
  
              // sections des commentaires
  
              const comments = document.querySelector(
                ".ct-div-block.quiz-desc.fullwidth.border-full.shadow-1"
              );
              if (comments) comments.innerHTML = "";
              if (data.dataEnonce.comment && Array.isArray(data.dataEnonce.comment)) {
                data.dataEnonce.comment.forEach((c) => {
                  const coHTML = `
                    <div id="quizdesc-text" class="ct-text-block pink-link">
                                                    
                      <span id="span-15-127" class="ct-span oxy-stock-content-styles">
                        <p>${c.label}</p>
                      </span>
                    
                    </div>
                    <div id="div_block-284-127" class="ct-div-block quiz-desc-infolist">
                        
                        <div id="div_block-1199-127" class="ct-div-block">
                            <div id="text_block-260-127" class="ct-text-block"><u>Date de publication :</u>&nbsp;<span id="span-263-120316" class="ct-span">${c.dateSav}</span></div>
                            <div id="text_block-4401-120316" class="ct-text-block"><u>Email :</u>&nbsp;<span id="span-4402-120316" class="ct-span"></span>${c.E_Mail}</div>
                            <div id="text_block-613-127" class="ct-text-block yellow-link"><u>Utilisateur :</u>&nbsp;<span id="span-614-127" class="ct-span"> <a href="${urlBase}/espaceMembre/detail/?id=${c.idOperateur}">${c.Prenom} ${c.Nom}</a></span></div>
                        </div>
                        <div>
                          <img id="image-profil" alt="${c.idOperateur}" src="${urlBase}/magoeMembre/membre${c.idOperateur}_262.png" class="ct-image nolazy" />
                        </div>
                    </div>
                    <div id="div_block-2313-120316" class="ct-div-block oxel_horizontal_divider padding-lr-10 darkpurple-link">
                      
                        <div id="code_block-2316-120316" class="ct-code-block oxel_horizontal_divider__line"></div>
                    </div>
                  `;
                  comments.insertAdjacentHTML("beforeend", coHTML);
                });
              }
  
  
               
     
    
          });
         // slid du traiter
         if (traiterSujetCorrige && traiterSujetCorrige.trim() !== "") {
            container.insertAdjacentHTML(
              "beforeend",
              `
                <div id="traiterSujets" class="culturequizz__slide" style="display: none;">
                  <div class="innerslide">
                    <div class="quiznumberq">
                      Traite de l'ennonce
                    </div>
                    <div class="traiterSujet">
                      <p>
                        ${traiterSujetCorrige}
                      </p>
                    </div>
                  </div>
                </div>
              `
            );
          }

          
          // Slide de score final :
          if (data.dataEnonce.users && Array.isArray(data.dataEnonce.users)) {
            data.dataEnonce.users.forEach((user) => {
              const scorUser = user.sommeNote.toFixed(2);
  
              container.insertAdjacentHTML(
                "beforeend",
                `
                      <div id="finalscore" class="culturequizz__slide" style="display: none;">
                        <div class="innerslide">
                          <div class="quiznumberq">Votre score...</div>
                          <div class="score-div" >
            
                            <div class="video-feedback" style="margin-top: 20px;">
                              <video id="scoreVideo" width="320" height="240" controls>
                                <source src="" type="video/mp4">
                                Votre navigateur ne supporte pas la vidéo.
                              </video>
                            </div>
            
                            <div>
                              <p  style="text-align: center; width: 100%;">
                                Vous avez bien répondu à <strong class="culturequizz__slide__goodanswers"></strong> questions sur 
                                <strong class="culturequizz__slide__answeredquestions"></strong>.
                              </p>
                              <div class="myscore">
                                <div>
                                  <div class="quizmoji"> im</div>
                                  <div class="culturequizz__slide__score" id="scoreBackground"></div>
                                </div>
                                <div class="average-score">Votre moyenne totale:<br>
                                  <div class="culturequizz__average">${scorUser}</div>
                                </div>
                            
                              </div>
                            
                            </div>
                            <div class="score_text" style="text-align: center; width: 100%;">
                              <div class="score_perfect">Bravo, bravo et encore bravo !</div>
                              <div class="score_verygood">Félicitations pour ce score quasi-parfait !</div>
                              <div class="score_middlegood">Super, vous maîtrisez bien votre sujet !</div>
                              <div class="score_good">Très bien, c'est une jolie performance !</div>
                              <div class="score_average">Bien, ça commence à faire beaucoup de bonnes réponses.</div>
                              <div class="score_middleaverage">Pas mal, c'est plutôt un bon score.</div>
                              <div class="score_lowaverage">Ouf, vous avez plus de 50% de bonnes réponses !</div>
                              <div class="score_low">Score un peu mitigé...</div>
                              <div class="score_bad">Il va falloir réviser un peu...</div>
                              <div class="score_verybad">Oups... Vous ferez mieux au prochain Quiz !</div>
                              <a style="cursor: pointer; text-decoration: none;" class="restart" >Recommencer le Quiz</a>
                            </div>
                            <div class="social buttons">
                              <div>Je partage mon score :</div>
                              <div class="buttons-list">
                                // section des lien sociaux
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    `
              );
            });
          }
  
          loader.style.display = "none";
          mainContent.style.display = "block";
  
          // Chargement des sons
          const goodSound = new Audio(
            window.BASE_URL + "media/audio/succesAudio.mpeg"
          ); // met ton son ici
          const badSound = new Audio(
            window.BASE_URL + "media/audio/lossAudio.mpeg"
          );
  
          container.addEventListener("click", function (e) {
            const li = e.target.closest("li.quiz-answer");
            if (li) {
              const input = li.querySelector("input[type=radio]");
              if (!input) return;
  
              const alreadySelected = input.checked;
              if (alreadySelected) return;
  
              input.checked = true;
            }
          });
  
          // 1. Slide de démarrage
          const question0 = document.getElementById("question0");
  
          if (question0) {
            question0.style.display = "block";
          } else {
            console.error("La question 0 n'existe pas encore dans le DOM !");
          }
  
          // 4. Valider une réponse
  
          container.addEventListener("click", function (e) {
            if (!e.target.classList.contains("validate-btn")) return;
            e.preventDefault();
  
            const btn = e.target;
  
            // loader visuel
            const loader = document.createElement("img");
            loader.className = "loader";
            loader.src =
              window.BASE_URL +
              "media/images/Eclipse@1x-1.0s-200px-200px (1).gif";
            loader.alt = "En cours...";
            loader.style.marginLeft = "10px";
            loader.style.height = "60px";
            loader.style.width = "60px";
            btn.textContent = "";
            btn.appendChild(loader);
  
            btn.style.pointerEvents = "none";
            btn.style.opacity = "0.6";
  
            const index = parseInt(btn.dataset.index);
            const questionDiv = document.getElementById(`question${index}`);
            const questionId = questions[index].id;
  
            const selectedInputs = questionDiv.querySelectorAll(
              `input[name="q${questionId}"]:checked`
            );
            const numberInput = questionDiv.querySelector(`input[type="number"]`);
            const textAreaInput = questionDiv.querySelector(`textarea`);
  
            let userValue = null;
            let reponseIds = [];
  
            if (numberInput && numberInput.value.trim() !== "") {
              const valeur = numberInput.value.trim();
              if (!isNaN(valeur)) {
                userValue = valeur;
              } else {
                alert("Veuillez saisir un nombre valide.");
                loader.remove();
                btn.textContent = "Valider";
                btn.style.pointerEvents = "auto";
                btn.style.opacity = "1";
                return;
              }
            } else if (textAreaInput && textAreaInput.value.trim() !== "") {
              userValue = textAreaInput.value.trim();
            } else if (selectedInputs.length > 0) {
              selectedInputs.forEach((input) => {
                reponseIds.push(input.value);
              });
            } else {
              alert("Veuillez sélectionner ou saisir une réponse.");
              loader.remove();
              btn.textContent = "Valider";
              btn.style.pointerEvents = "auto";
              btn.style.opacity = "1";
              return;
            }
  
            // Construire l'URL
            const url = new URL(baseUrl + "/api_json/savExosPlay_json.php");
            url.searchParams.append("idQuestion", questionId);
            url.searchParams.append("uiEnonce", uiEnonce);
            url.searchParams.append("idOperateur", idOperateur);
  
            if (userValue !== null) {
              url.searchParams.append(`reponse${questionId}`, userValue);
            } else {
              reponseIds.forEach((id) => {
                url.searchParams.append(`reponse${id}`, "on");
              });
            }
  
            fetch(url)
              .then((res) => res.json())
              .then((result) => {
                loader.remove();
                btn.style.pointerEvents = "auto";
                btn.style.opacity = "1";
  
              
  
                if (userValue !== null) {
                  // Valider texte ou nombre
                  const bonneReponseObj = result.reponse.find(
                    (rep) => rep[3] === "Vraie"
                  );
                  let bonneValeur = bonneReponseObj?.[1]
                    ?.toString()
                    .toLowerCase();
  
                  let estCorrect = false;
                  if (numberInput) {
                    estCorrect =
                      parseFloat(userValue) === parseFloat(bonneValeur);
                  } else {
                    estCorrect = bonneValeur === userValue.toLowerCase();
                  }
  
                 
  
                  (estCorrect ? goodSound : badSound).play();
  
                  if (numberInput) {
                      numberInput.style.borderColor = estCorrect
                        ? "#004624"
                        : "#f55c5cff";
                    numberInput.disabled = true;
                   
                
                  }
                  if (textAreaInput) {
                      textAreaInput.style.borderColor = estCorrect
                      ? "#004624"
                      : "#f55c5cff";
                    textAreaInput.disabled = true;
                  
                    
                  }
                  
                  const bonneRepDiv = questionDiv.querySelector('.textBone');
                  if (bonneRepDiv) {
                    bonneRepDiv.style.display = 'block';
                    bonneRepDiv.style.opacity = 1;
                  }
                
                } else {
                  // Valider choix multiples (checkbox ou radio)
                  const answers = questionDiv.querySelectorAll("ul li");
                  answers.forEach((li) => {
                    const input = li.querySelector(
                      "input[type=checkbox], input[type=radio]"
                    );
                    if (!input) return;
  
                    const idChecked = input.value;
                    const dataReponse = result.reponse.find(
                      (rep) => rep[0] == idChecked
                    );
                    const estBonne = dataReponse?.[3] === "Vraie";
  
                    if (input.checked) {
                      li.style.backgroundColor = estBonne
                        ? "#1af00aff"
                        : "#f55c5cff";
                      (estBonne ? goodSound : badSound).play();
                    } else if (estBonne) {
                      li.style.backgroundColor = "#1af00aff";
                    }
  
                    input.disabled = true;
                  });
  
                  const clickableItems = questionDiv.querySelectorAll("label, li");
                  clickableItems.forEach((el) => {
                    el.style.pointerEvents = "none"; // bloque tout clic
                  
                  });
                        // Afficher explication + bonne réponse
  
                  // const resultBlock = questionDiv.querySelector(
                  //   ".culturequizz__slide__result"
                  // );
                  // const fullResponseP =
                  //   resultBlock.querySelector(".full-response p");
  
                  // const bonneReponseObj = result.reponse.filter(
                  //   (rep) => rep[3] === "Vraie"
                  // );
  
                  // if (bonneReponseObj.length > 1) {
                  //   const texteBonneReponse = bonneReponseObj
                  //     .map((rep) => rep[1])
                  //     .join(", ");
                  //   fullResponseP.textContent = `Les bonnes réponses sont : ${texteBonneReponse}`;
                  // } else if (bonneReponseObj.length === 1) {
                  //   const texteBonneReponse = bonneReponseObj[0][1];
                  //   fullResponseP.textContent = `La bonne réponse est : ${texteBonneReponse}`;
                  // } else {
                  //   fullResponseP.textContent = "Réponse non disponible";
                  // }
  
                  // resultBlock.style.display = "block";
                  // resultBlock.style.opacity = 1;
  
                }
  
                // Masquer bouton valider
                questionDiv.querySelector(".validate-btn").style.display = "none";
  
          
          
          
          
  
                // Afficher la question suivante ou score
                if (index === questions.length - 1) {
                   const slidTraiter = document.getElementById("traiterSujets");
                   if(slidTraiter){
                    slidTraiter.style.display= "block";
                    slidTraiter.style.opacity = 1;
                    slidTraiter.scrollIntoView({ behavior: "smooth" });
                   }
                   scoreFinal();
               
                } else {
                  const currentIndex = parseInt(e.target.dataset.index);
                  const currentQuestion = document.getElementById(
                    `question${currentIndex}`
                  );
                  const nextQuestion = document.getElementById(
                    `question${currentIndex + 1}`
                  );
  
                  if (nextQuestion) {
                    nextQuestion.style.display = "block";
  
                    // Optionnel : scroll automatique jusqu’à la prochaine question
                    nextQuestion.scrollIntoView({ behavior: "smooth" });
                  }
                }
              })
              .catch((err) => {
                console.error("Erreur API :", err);
                alert(
                  "Erreur lors de la validation de la réponse, Merci de ressaier"
                );
                loader.remove();
                btn.style.pointerEvents = "auto";
                btn.style.display = "block";
                btn.style.opacity = 1;
                btn.textContent = "Valider";
              });
          });
 
       
  
          // 6. Afficher le score final quand on clique sur "Voir mon score"
       
          function scoreFinal(){
              // Afficher la slide de score
              const scoreSlide = document.getElementById("finalscore");
              if (scoreSlide) {
                scoreSlide.style.display = "block";
                scoreSlide.style.opacity = 1;
                scoreSlide.scrollIntoView({ behavior: "smooth" });
  
                // Calcul du score
                const totalQuestions = questions.length;
                let correctAnswers = 0;
  
                questions.forEach((q) => {
                  const answerList =
                    data.dataEnonce.DataQuest[`rep_${q.id}`] || [];
  
                  // 🟢 Cas réponse cochée
                  const selected = document.querySelector(
                    `input[name="q${q.id}"]:checked`
                  );
                  if (selected) {
                    const selectedAnswer = answerList.find(
                      (a) => a.id == selected.value
                    );
                    if (selectedAnswer && selectedAnswer.type === "Vraie") {
                      correctAnswers++;
                    }
                  }
                      
  
                  // 🟢 Cas réponse saisie (text)
               

                  const textInput = document.querySelector(`textarea[name="q${q.id}_text"]`);
                  const numberInput = document.querySelector(`input[name="q${q.id}_number"]`);

                  let userText = null;

                  if (textInput && textInput.value.trim() !== "") {
                    userText = textInput.value.trim();
                  } else if (numberInput && numberInput.value.trim() !== "") {
                    userText = numberInput.value.trim();
                  }
                  if (userText !== null) {
                   
  
                    const bonneReponse = answerList.find(
                      (rep) => rep.type === "Vraie"
                    );
                    const bonneValeur = bonneReponse?.label?.toLowerCase();
                    console.log("valeur saisi ", userText);
                    console.log("bonne reponse ", bonneValeur);
  
                    if (userText === bonneValeur) {
                      correctAnswers++;
                    }
                  }
                });
  
                const pourcentage = Math.round(
                  (correctAnswers / totalQuestions) * 100
                );
  
                // Afficher les valeurs
                scoreSlide.querySelector(
                  ".culturequizz__slide__goodanswers"
                ).textContent = correctAnswers;
                scoreSlide.querySelector(
                  ".culturequizz__slide__answeredquestions"
                ).textContent = totalQuestions;
                scoreSlide.querySelector(
                  ".culturequizz__slide__score"
                ).textContent = pourcentage + "%";
  
                // Changer le fond selon le score
                const scoreBg = scoreSlide.querySelector("#scoreBackground");
                if (scoreBg) {
                  if (pourcentage === 100) {
                    scoreBg.style.backgroundColor = "#1af00a";
                  } else if (pourcentage >= 80) {
                    scoreBg.style.backgroundColor = "#89af4bff";
                  } else if (pourcentage >= 60) {
                    scoreBg.style.backgroundColor = "#fc6907ff";
                  } else if (pourcentage >= 40) {
                    scoreBg.style.backgroundColor = "#ee5a04ff";
                  } else {
                    scoreBg.style.backgroundColor = "#ff4b4b";
                  }
                }
  
                // Affichage d'un emoji animé (GIF) selon le score
                const quizmojiDiv = scoreSlide.querySelector(".quizmoji");
  
                if (quizmojiDiv) {
                  let imgSrc = "";
  
                  if (pourcentage === 100) {
                    imgSrc =  window.BASE_URL+"media/images/partying_face3.gif"; // GIF de trophée
                  } else if (pourcentage >= 80) {
                    imgSrc = window.BASE_URL+"media/images/beaming_face_with_smilin-mini.gif"; // fête 🎉
                  } else if (pourcentage >= 60) {
                    imgSrc = window.BASE_URL+"media/images/smiling_face_with_sunglasses.gif"; // sourire
                  } else if (pourcentage >= 40) {
                    imgSrc = window.BASE_URL+"media/images/weary_face.gif"; // neutre
                  } else {
                    imgSrc = window.BASE_URL+"media/images/cry.gif"; // triste 😢
                  }
  
                  quizmojiDiv.innerHTML = `<img src="${imgSrc}" alt="" class="emoji-gif">`;
                  quizmojiDiv.style.display = "block";
                  quizmojiDiv.style.opacity = 1;
                }
  
                const score = Math.round((correctAnswers / totalQuestions) * 100);
  
                const urlWithScore = `${window.BASE_URL + "?id=" + id}/?score=${score}`;
                const message = `J'ai eu ${score} points sur ${window.BASE_URL + "?id=" + id} — Essaie de me battre !`;
                const encodedMessage = encodeURIComponent(message);
                const encodedUrl = encodeURIComponent(urlWithScore);
  
                // ...
  
                const buttonsList = scoreSlide.querySelector(".buttons-list");
                if (buttonsList) {
                  buttonsList.innerHTML = `
                    <a href="https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}" target="_blank" class="button button--main js-culturequizz-fb-share">
                      <img src="${window.BASE_URL}media/images/733547.png" alt="Facebook" width="15" height="15">
                    </a>
                    <a href="https://twitter.com/intent/tweet?text=${encodedMessage}" target="_blank" class="button button--main js-culturequizz-tw-share">
                      <img src="${window.BASE_URL}media/images/733579.png" alt="Twitter" width="15" height="15">
                    </a>
                    <a href="https://api.whatsapp.com/send?text=${encodedMessage}" target="_blank" class="button button--main js-culturequizz-tw-share">
                      <img src="${window.BASE_URL}media/images/733585.png" alt="WhatsApp" width="15" height="15">
                    </a>
                    <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}" target="_blank" class="button button--main js-culturequizz-tw-share">
                      <img src="${window.BASE_URL}media/images/733561.png" alt="LinkedIn" width="15" height="15">
                    </a>
                  `;
                }
  
                // affichage du video en fonction du pourcentage
                const videoElement = scoreSlide.querySelector("#scoreVideo");
                let videoSrc = "";
  
                if (pourcentage === 100) {
                  videoSrc = window.BASE_URL +"media/video/succesVideo.mp4";
                } else if (pourcentage >= 50) {
                  videoSrc = window.BASE_URL +"media/video/moyenneVideo.mp4";
                } else {
                  videoSrc = window.BASE_URL +"media/video/lossVideo.mp4";
                }
  
                if (videoElement) {
                  const source = videoElement.querySelector("source");
                  source.setAttribute("src", videoSrc);
                  videoElement.load(); // recharge la nouvelle vidéo
                  videoElement.play(); // démarre automatiquement
                }
  
                // Afficher le bon message
                const levels = [
                  { class: ".score_perfect", min: 100 },
                  { class: ".score_verygood", min: 90 },
                  { class: ".score_middlegood", min: 80 },
                  { class: ".score_good", min: 70 },
                  { class: ".score_average", min: 60 },
                  { class: ".score_middleaverage", min: 50 },
                  { class: ".score_lowaverage", min: 40 },
                  { class: ".score_low", min: 30 },
                  { class: ".score_bad", min: 20 },
                  { class: ".score_verybad", min: 0 },
                ];
  
                levels.forEach(({ class: className }) => {
                  const el = scoreSlide.querySelector(className);
                  if (el) el.style.display = "none";
                });
  
                const matchedLevel = levels.find((l) => pourcentage >= l.min);
                if (matchedLevel) {
                  const msgEl = scoreSlide.querySelector(matchedLevel.class);
                  if (msgEl) msgEl.style.display = "block";
                }
              }
          }
  
          // 7. Recommencer le quiz
          container.addEventListener("click", function (e) {
            if (e.target.classList.contains("restart")) {
              e.preventDefault();
  
              // Cacher la slide de score
              const scoreSlide = document.getElementById("finalscore");
              if (scoreSlide) {
                scoreSlide.style.display = "none";
              }
              const slidTraiter = document.getElementById("traiterSujets");
              if(slidTraiter){
                    slidTraiter.style.display= "none";
                   slidTraiter.style.opacity = 0;
              }
               
  
              // Réinitialiser les questions
              questions.forEach((q, index) => {
                const slide = document.getElementById(`question${index}`);
                if (slide) {
                  slide.style.display = "none";
  
                  // Réactiver les boutons
                  const validateBtn = slide.querySelector(".validate-btn");
                  const nextBtnWrapper =
                    slide.querySelector("p .next-btn")?.parentElement;
                  const scoreWrapper = slide.querySelector(".score-wrapper");
  
                  if (validateBtn) {
                    validateBtn.style.display = "block";
                    validateBtn.style.opacity = 1;
                    validateBtn.textContent = "Valider";
                  }
                  if (nextBtnWrapper) nextBtnWrapper.style.display = "none";
                  if (scoreWrapper) scoreWrapper.style.display = "none";
  
                  const answerItems = slide.querySelectorAll("li.quiz-answer");
                  answerItems.forEach((li) => {
                    // Réactiver les champs désactivés
                    const allInputs = li.querySelectorAll("input, textarea");
                    allInputs.forEach((input) => {
                      input.disabled = false;
                      input.classList.remove("disabled");
                      input.style.borderColor = ""; 

                       const bonneRepDiv = li.querySelector('.textBone');
                      if (bonneRepDiv) {
                        bonneRepDiv.style.display = 'none';
                        bonneRepDiv.style.opacity = 0;
                      }
                      if (
                        input.type === "text" ||
                        input.type === "number" ||
                        input.tagName.toLowerCase() === "textarea"
                      ) {
                        input.value = ""; // vider le contenu
                      }
  
                      if (input.type === "radio" || input.type === "checkbox") {
                        input.checked = false; // décocher
                      }
                    
                    });
                  });
                  // Réactiver les labels ou li cliquables
                  const clickableItems = slide.querySelectorAll("label, li");
                  clickableItems.forEach((el) => {
                    el.style.pointerEvents = "auto";
                    el.classList.remove("disabled");
                    el.style.backgroundColor = "white";
                  });
  
                  const resultBlockCharger = slide.querySelector(
                    ".culturequizz__slide__result"
                  );
                  resultBlockCharger.style.display = "none";
                  resultBlockCharger.style.opacity = 0;
  
                  const fullResponsePcharger =
                    resultBlockCharger?.querySelector(".full-response p");
  
                  if (fullResponsePcharger) {
                    fullResponsePcharger.textContent = "";
                  }
                }
              });
  
              // Afficher la première question
              const firstSlide = document.getElementById("question0");
              if (firstSlide) {
                firstSlide.style.display = "block";
                firstSlide.scrollIntoView({ behavior: "smooth" });
              }
            }
          });
  
          //  preparation des donnes a envoyer a l'api pour l'ajout des commentaires
          const envoyerCommentaire = async (
            label,
            idEnoncee,
            idOperateur,
            dateSav
          ) => {
            const payload = {
              tblName: "t_exercice_comment",
              tbl_rowLabel: [
                "id",
                "label",
                "idEnoncee",
                "idOperateur",
                "dateSav",
              ],
              tbl_rowType: [
                "INT(11) UNSIGNED AUTO_INCREMENT PRIMARY KEY,",
                "VARCHAR(255) NOT NULL,",
                "INT(11) NOT NULL,",
                "INT(11) NOT NULL,",
                "DATETIME NOT NULL",
              ],
              tbl_rowValue_add: [[0, label, idEnoncee, idOperateur, dateSav]],
              typeReqAdd: ["insert"],
              typeReqCheck: ["ByTrialEntry"],
  
              // Valeurs d’index pour cette structure simple :
              idOffLineIndex: 0,
              idOnLineIndex: 0,
              labelIndex: 1,
              idParentIndex: 2,
              singleEntryIndex: 3,
              dualEntryIndex: 0,
            };
            console.log("données reçues par l'API :", JSON.stringify(payload, null, 2));

          
            try {
              const answer = await fetch(baseUrl + "/addData_json.php", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
              });
  
              const dataComment = await answer.json();
  
              console.log("Réponse de l'API :", dataComment);
              console.log(
                "dataComment.error_msg_add:",
                dataComment.error_msg_add
              );
  
              if (dataComment.error_msg_add === "OK") {
                alert("Commentaire envoyé avec succès !");
                const modal = document.querySelector("exampleModal");
                if (modal) {
                  const modalInstance = bootstrap.Modal.getInstance(modal);
                  if (modalInstance) {
                    modalInstance.hide();
                  }
                }
  
                // ✅ Recharge la page
                location.reload();
              } else {
                alert(
                  "Erreur lors de l'envoi du commentaire : " +
                    (dataComment.error_msg_add || "inconnue")
                );
              }
            } catch (error) {
              console.error("Erreur réseau :", error);
            }
          };
  
          // 8. Gestion des boutons de partage ou erreur
          document.addEventListener("click", function (e) {
            // ✅ Ouvrir le modal d'erreur
            if (e.target.closest("#signalpopup")) {
              const myModal = new bootstrap.Modal(
                document.getElementById("exampleModal")
              );
              myModal.show();
            }
  
            // ✅ Envoyer un commentaire
           
          });
          document
              .querySelector("#exampleModal .btn-success")
              .addEventListener("click", function () {
                console.log("btn valider");
  
                const contenuComment = document
                  .getElementById("message-text")
                  .value.trim();
                const idExo = id;
                const idUser = idOperateur;
                const date = new Date();
  
                if (!contenuComment) {
                  alert("Veuillez écrire un message.");
                  console.log("entrer un text");
                } else {
                  envoyerCommentaire(contenuComment, idExo, idUser, date);
                }
            });
        })
        .catch((err) => {
          console.error("Erreur :", err);
          alert("Erreur : " + err);
        });
    })
    .catch((err) => {
      console.error("Erreur API :", err);
      alert("eureur de verification de la session ." + err);
    });

