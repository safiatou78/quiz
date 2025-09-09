<!DOCTYPE html>
<html lang="fr-FR" prefix="og: https://ogp.me/ns#">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- Détection dynamique BASE_URL -->
    <script>
        const isLocalhost = window.location.hostname.includes("localhost");
        const BASE_URL = isLocalhost ?
            "http://localhost/magoerevision/nosCours/exos/quiz/" :
            "https://magoerevision.com/nosCours/exos/quiz/";

        const titlePage = "Dérroulement des exercices Magoe";

        // Définir dans le window global
        window.BASE_URL = BASE_URL;
        window.titlePage = titlePage;
        document.title = titlePage;
        // Ajouter dynamiquement les liens CSS et JS dans <head>
        const head = document.head;
        const css3 = document.createElement("link");
        css3.rel = "icon";
        css3.type = "image/png";
        css3.href = `${BASE_URL}media/images/logo_magoe_education_512.png`;
        head.appendChild(css3);
        const css1 = document.createElement("link");
        css1.rel = "stylesheet";
        css1.href = `${BASE_URL}css/quiz.css`;
        head.appendChild(css1);

        const css2 = document.createElement("link");
        css2.rel = "stylesheet";
        css2.href = `${BASE_URL}css/bootstrap.min.css`;
        head.appendChild(css2);


        const script1 = document.createElement("script");
        script1.src = `${BASE_URL}js/bootstrap.bundle.min.js`;
        script1.defer = true;
        head.appendChild(script1);
    </script>

    <!-- Preload Google Fonts -->
    <link rel="preload" as="style" href="https://fonts.googleapis.com/css?family=Source+Sans+Pro:600,700,regular,italic,600italic,700italic,&display=swap" />

</head>

<body>
    <!-- loader -->
    <div id="loader" style="display: flex; justify-content: center; align-items: center; height: 100vh; background: white; position: fixed; width: 100%; top: 0; left: 0; z-index: 9999;">
        <div>
            <!-- Image chargée dynamiquement -->
            <img id="loader-img" alt="" style="width: 220px; height: 220px;" />
            <p style="text-align:center; font-weight: bold;">Chargement en cours...</p>
        </div>
    </div>


    <main id="section-3-123" class=" ct-section" style="display: none;">
        <div class="ct-section-inner-wrap">
            <!-- Section image joueur -->
            <section id="section-88-127" class="ct-section story-section">
                <div class="ct-section-inner-wrap">
                    <div id="toolset_view-113-127" class="ct-toolset-view">
                        <div class="story-bloc slid">
                            <!-- utilisateur  -->

                        </div>
                    </div>
                </div>
            </section>
            <!-- end section -->
            <section id="section-11-127" class="ct-section">
                <div class="ct-section-inner-wrap">
                    <div style="
                            display: flex;
                            width: 100%;
                            flex-direction: row;
                            align-items: stretch;
                            justify-content: space-between;
                            flex-wrap: nowrap;
                        " id="new_columns-16-127">
                        <section id="div_block-17-127" class="ct-div-block quiz-maindiv">
                            <article id="div_block-837-127" class="ct-div-block fullwidth">
                                <section id="div_block-1399-120316" class="ct-div-block fullwidth padding-lr-10">

                                    <!-- titre de l'enoncé -->
                                    <div id="div_block-1391-116576" class="ct-div-block oxel_horizontal_divider">
                                        <h3 id="headline-99-127" class="ct-headline quiz-heading"><span id="span-100-127" class="ct-span"></span></h3>
                                        <div id="code_block-1393-116576" class="ct-code-block oxel_horizontal_divider__line"></div>
                                    </div>
                                    <section style="border: 2px; background-color: #004624; color:#fff; border-radius: 15px; padding: 20px; width:100%">

                                        <div id="text_block-1141-127" class="ct-text-block"><span id="span-1142-120316" class="ct-span"></span></div>
                                    </section>

                                </section>
                                <!-- section question reponse  score-->
                                <section id="div_block-771-127" class="ct-div-block fullwidth padding-lr-10">
                                    <div id="div_block-1905-120316" class="ct-div-block fullwidth">
                                        <div id="shortcode-1907-120316" class="ct-shortcode quiz-view-div"><input type="hidden" id="quiz-id" value="299192" />
                                            <div id="quizz-scroll" class="page__content culturequizz" timing="ancienquiz">
                                                <div class="culturequizz__slides">


                                                    <div id="finalscore" class="culturequizz__slide culturequizz__slide--inter culturequizz__slide--last wp-content quizgame" data-slide-nb="1000" style="background-color: #004624;">
                                                        <div class="innerslide">
                                                            <div class="quiznumberq">Votre score...</div>

                                                            <div class="fullwidth"></div>

                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <style>
                                                .newsletter-block {
                                                    display: flex;
                                                    flex-direction: column;
                                                    margin-top: 30px;
                                                    align-items: center;
                                                    justify-content: center;
                                                    gap: 10px;
                                                    background: rgba(255, 255, 255, 0.10);
                                                    padding: 15px 8px;
                                                    border-radius: 12px;
                                                    border: solid rgba(255, 255, 255, 0.20) 1px;
                                                }

                                                .newsletter-block a {
                                                    color: #ffb921;
                                                    font-style: italic;
                                                    text-decoration: underline;
                                                }

                                                .mailster-form {
                                                    margin-bottom: 5px !important;
                                                }
                                            </style>
                                        </div>
                                    </div>
                                    <!-- Section des boutons suivant et precedant -->

                                    <div id="toolset_view-4298-120316" class="ct-toolset-view fullwidth">
                                        <!-- section des boutons -->
                                    </div>



                                    <div id="div_block-39-127" class="ct-div-block fullwidth partage">

                                        <!-- bouton de partage -->
                                    </div>
                                </section>
                                <!-- end section -->



                                <!-- Section des videos -->
                                <section id="div_block-362-127" class="ct-div-block fullwidth">
                                    <div id="div_block-1351-127" class="ct-div-block oxel_horizontal_divider padding-lr-10">
                                        <h3 id="headline-1352-127" class="ct-headline subtitle-line">Videos</h3>
                                        <div id="code_block-1353-127" class="ct-code-block oxel_horizontal_divider__line"></div>
                                    </div>
                                    <div id="_dynamic_list-1745-120316" class="oxy-dynamic-list slidemobile">
                                        <!-- VIDEAO DYNAMIQUE -->

                                    </div>
                                </section>
                                <!-- end section -->

                                <!-- Section des matieres -->
                                <section id="div_block-2312-120316" class="ct-div-block fullwidth">
                                    <div id="div_block-2313-120316" class="ct-div-block oxel_horizontal_divider padding-lr-10 darkpurple-link">
                                        <a id="link-4314-120316" class="ct-link">
                                            <h3 id="headline-2314-120316" class="ct-headline subtitle-line">Matiere</h3>
                                        </a>
                                        <div id="code_block-2316-120316" class="ct-code-block oxel_horizontal_divider__line"></div>
                                    </div>
                                    <div id="_dynamic_list-2317-120316" class="oxy-dynamic-list slidemobile">


                                    </div>
                                </section>
                                <!-- end section -->


                                <section id="div_block-1190-127" class="ct-div-block fullwidth padding-lr-10">
                                    <div id="div_block-1391-116576" class="ct-div-block oxel_horizontal_divider">
                                        <h3 id="headline-1392-116576" class="ct-headline subtitle-line">Commentaires</h3>
                                        <div id="code_block-1393-116576" class="ct-code-block oxel_horizontal_divider__line"></div>
                                    </div>
                                    <div id="div_block-257-127" class="ct-div-block quiz-desc fullwidth border-full shadow-1">
                                        <div id="quizdesc-text" class="ct-text-block pink-link">

                                        </div>

                                    </div>
                                </section>
                            </article>

                        </section>

                        <!-- section a droite  -->
                        <aside id="div_block-18-127" class="ct-div-block quiz-sidediv">
                            <div id="div_block-137-127" class="ct-div-block side-line padding-lr-10">

                                <div id="div_block-9-68330" class="ct-div-block oxel_horizontal_divider">
                                    <div id="code_block-10-68330" class="ct-code-block oxel_horizontal_divider__line"></div>
                                    <h3 id="headline-30-68282" class="ct-headline subtitle-line">Autres exercices</h3>
                                    <div id="code_block-12-68330" class="ct-code-block oxel_horizontal_divider__line"></div>
                                </div>
                                <div id="div_block-29-68282" class="ct-div-block other-game-block">


                                </div>
                                <div id="code_block-4489-120316" class="ct-code-block">
                                    <div data-fuse="23108130444"></div>
                                </div>
                                <div id="code_block-3821-120316" class="ct-code-block stickypublift">
                                    <div data-fuse="23108130798"></div>
                                </div>
                            </div>
                        </aside>
                        <!-- end droite  -->

                    </div>
                    <div id="code_block-4694-120316" class="ct-code-block"></div>
                </div>
            </section>
            <a id="link-1386-127" class="ct-link oxel_back_to_top_container" href="#top" target="_self">
                <div id="code_block-1387-127" class="ct-code-block"></div>
                <div id="fancy_icon-1388-127" class="ct-fancy-icon oxel_back_to_top_icon">
                    <svg id="svg-fancy_icon-1388-127">
                        <use xlink:href="#FontAwesomeicon-arrow-up">
                        </use>
                    </svg>
                </div>
            </a>

        </div>
    </main>



    <svg style="display: none;">
        <symbol id="FontAwesomeicon-arrow-up" viewBox="0 0 320 512">
            <path fill="#004624" d="M279 224H41c-35.3 0-53.5-43-28.3-68.3L132.7 36.7c15.6-15.6 40.9-15.6 56.6 0L307.3 155.7c25.2 25.2 7 68.3-28.3 68.3z" />
        </symbol>
    </svg>

    <!-- Appliquer l'image de chargement dynamiquement -->
    <script>
        document.addEventListener("DOMContentLoaded", () => {
            const loaderImg = document.getElementById("loader-img");
            if (loaderImg) {
                loaderImg.src = `${window.BASE_URL}media/images/loaddingBouton.gif`;
            }
        });

         window.USER_INFO = {
                email: "safiatoubalde427@istmamou.com",
                motDePasse: "safibouba2000",
                id:25811
            };

       if (!window.__QUIZ_SCRIPT_LOADED__) {
            window.__QUIZ_SCRIPT_LOADED__ = true;
            const script = document.createElement("script");
            script.src = `${window.BASE_URL}js/quiz.js`;
            script.defer = true;
            document.body.appendChild(script);
        }

    </script>




</body>

</html>