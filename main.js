/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/images/Fatlleta.jpg"
/*!*********************************!*\
  !*** ./src/images/Fatlleta.jpg ***!
  \*********************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"de1daa5f14cc9ab3d05a.jpg\";\n\n//# sourceURL=webpack://odin-restaurante-page/./src/images/Fatlleta.jpg?\n}");

/***/ },

/***/ "./src/about.js"
/*!**********************!*\
  !*** ./src/about.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   aboutPage: () => (/* binding */ aboutPage)\n/* harmony export */ });\n/* harmony import */ var _images_Fatlleta_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./images/Fatlleta.jpg */ \"./src/images/Fatlleta.jpg\");\n\n\nconst aboutPage = document.createElement(\"div\");\naboutPage.textContent = `Fatlleta created this just because she likes all these dishes.\nAlso she has weird eyes.\nShe likes eating a lot.\nAnd is also cutelleta.`;\n\n\n\n//# sourceURL=webpack://odin-restaurante-page/./src/about.js?\n}");

/***/ },

/***/ "./src/homepage.js"
/*!*************************!*\
  !*** ./src/homepage.js ***!
  \*************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   homePage: () => (/* binding */ homePage)\n/* harmony export */ });\n/* harmony import */ var _images_Fatlleta_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./images/Fatlleta.jpg */ \"./src/images/Fatlleta.jpg\");\n\n\nconst homePage = document.createElement(\"div\");\nconst header = document.createElement(\"h2\");\n\nheader.textContent = \"Welcome to Fatlleta's pizza!\";\n\nhomePage.textContent = `Here at Fatlleta's pizza we have the best pizzas, certified by Fatlleta\\nCheese, Pepperoni, Spaghetti, Bacon\\n`;\n\nhomePage.style.backgroundImage = `url(${_images_Fatlleta_jpg__WEBPACK_IMPORTED_MODULE_0__})`;\nhomePage.style.minHeight = \"100vh\";\nhomePage.style.backgroundPosition = \"center\";\nhomePage.appendChild(header);\n\n\n\n//# sourceURL=webpack://odin-restaurante-page/./src/homepage.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _homepage_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./homepage.js */ \"./src/homepage.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n/* harmony import */ var _about_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./about.js */ \"./src/about.js\");\n \n\n\n\nconst contentDiv = document.getElementById(\"content\");\nconst homeButton = document.getElementById(\"home\");\nhomeButton.addEventListener('click', (event) => {\n    contentDiv.textContent = \"\";\n    contentDiv.appendChild(_homepage_js__WEBPACK_IMPORTED_MODULE_0__.homePage);\n});\nconst menuButton = document.getElementById(\"Menu\");\nmenuButton.addEventListener('click', (event) => {\n    contentDiv.textContent = \"\";\n    contentDiv.appendChild(_menu_js__WEBPACK_IMPORTED_MODULE_1__.menuPage);\n});\nconst aboutButton = document.getElementById(\"About\");\naboutButton.addEventListener('click', (event) => {\n    contentDiv.textContent = \"\";\n    contentDiv.appendChild(_about_js__WEBPACK_IMPORTED_MODULE_2__.aboutPage);\n});\n\n\n\n//# sourceURL=webpack://odin-restaurante-page/./src/index.js?\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   menuPage: () => (/* binding */ menuPage)\n/* harmony export */ });\n/* harmony import */ var _images_Fatlleta_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./images/Fatlleta.jpg */ \"./src/images/Fatlleta.jpg\");\n\n\nconst menuPage = document.createElement(\"div\");\nmenuPage.textContent = \"Our menu includes the following:\"\nconst menuList = document.createElement(\"ul\");\nconst pizzaItem = document.createElement(\"li\");\npizzaItem.textContent = \"Pizza\";\nconst burritoItem = document.createElement(\"li\");\nburritoItem.textContent = \"Burrito\";\nconst calzoneItem = document.createElement(\"li\");\ncalzoneItem.textContent = \"Calzone\";\nconst enchiladaItem = document.createElement(\"li\");\nenchiladaItem.textContent = \"Enchilada\";\n\nmenuList.appendChild(pizzaItem);\nmenuList.appendChild(burritoItem);\nmenuList.appendChild(calzoneItem);\nmenuList.appendChild(enchiladaItem);\n\nmenuPage.style.backgroundImage = `url(${_images_Fatlleta_jpg__WEBPACK_IMPORTED_MODULE_0__})`;\nmenuPage.style.minHeight = \"100vh\";\nmenuPage.appendChild(menuList);\n\n\n\n//# sourceURL=webpack://odin-restaurante-page/./src/menu.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;