import * as piece from '../data/pieces.js';
import { ROOT_DIV } from '../helper/constants.js';
import { globalState } from '../index.js';

// use when you want to render piece on board
function pieceRender (data) {
    
    data.forEach(row => {
        row.forEach(square => {
            // if square has piece
            if (square.piece) {
                const squareEl = document.getElementById(square.id);

                // create piece
                const piece = document.createElement("img");
                piece.src = square.piece.img;
                piece.classList.add("piece");

                // insert piece into square element
                squareEl.appendChild(piece)
                
            }
        });
    });
    
}

// use when you want to render board for first time when game start
function initGameRender (data) {
    data.forEach(element => {
        const rowEl = document.createElement("div");
        element.forEach(square => {
            const squareDiv = document.createElement("div");
            squareDiv.id = square.id;
            squareDiv.classList.add(square.color, "square");

            // render black pawn
            if (square.id[1] == 7) {
                square.piece = piece.blackPawn(square.id);
            }

            // render black rook
            if (square.id == "h8" || square.id == "a8") {
                square.piece = piece.blackRook(square.id);
            }

            // render black knight
            if (square.id == "g8" || square.id == "b8") {
                square.piece = piece.blackKnight(square.id);
            }

            // render black bishop
            if (square.id == "f8" || square.id == "c8") {
                square.piece = piece.blackBishop(square.id);
            }

            // render black queen
            if (square.id == "d8") {
                square.piece = piece.blackQueen(square.id);
            }

            // render black king
            if (square.id == "e8") {
                square.piece = piece.blackKing(square.id);
            }

            // render white pawn
            if (square.id[1] == 2) {
                square.piece = piece.whitePawn(square.id);
            }

            // render white rook
            if (square.id == "h1" || square.id == "a1") {
                square.piece = piece.whiteRook(square.id);
            }

            // render white knight
            if (square.id == "g1" || square.id == "b1") {
                square.piece = piece.whiteKnight(square.id);
            }

            // render white bishop
            if (square.id == "f1" || square.id == "c1") {
                square.piece = piece.whiteBishop(square.id);
            }

            // render white queen
            if (square.id == "d1") {
                square.piece = piece.whiteQueen(square.id);
            }

            // render white king
            if (square.id == "e1") {
                square.piece = piece.whiteKing(square.id);
            }


            rowEl.appendChild(squareDiv);
        });
        rowEl.classList.add("squareRow");
        ROOT_DIV.appendChild(rowEl);
        
    });
    
    pieceRender(data);
}

// render hightlight circle
function renderHightlight(squareId) {
    console.log(squareId);
    
    const hightlightSpan = document.createElement("span");
    hightlightSpan.classList.add("hightlight");
    document.getElementById(squareId).appendChild(hightlightSpan);
}  

// clear all hightlights from the board
function clearHightlight() {
    globalState.forEach(row => {
                row.forEach(element => {
                    if (element.id == hightlight) {
                        element.hightLight = true;
                    }
                });
            });
}

export {initGameRender, renderHightlight};

// parte 8