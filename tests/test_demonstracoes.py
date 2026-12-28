"""Conferência dos exemplos próprios versionados, sem depender do acervo privado."""

import unittest
from pathlib import Path

from pypdf import PdfReader
from reportlab.lib.pagesizes import A4


class Demonstracoes(unittest.TestCase):
    def test_ensaios_publicados(self):
        raiz = Path(__file__).resolve().parents[1] / "docs/reports"
        for n, respostas in [(1, "1. B"), (2, "1. B 2. C")]:
            with self.subTest(ensaio=n):
                paginas = PdfReader(raiz / f"ensaio-{n}-integral.pdf").pages
                self.assertEqual(len(paginas), n + 1)
                total = 0
                for i, pagina in enumerate(paginas, 1):
                    self.assertAlmostEqual(pagina.mediabox.width, A4[0], places=2)
                    self.assertAlmostEqual(pagina.mediabox.height, A4[1], places=2)
                    texto = " ".join(pagina.extract_text().split())
                    self.assertIn("Vestibular Livre", texto)
                    self.assertIn("https://vestibular.nosreme.cloud", texto)
                    self.assertEqual(texto.count("Gabarito"), int(i == len(paginas)))
                    total += len(pagina.images)
                self.assertEqual(total, 6 * n)
                self.assertTrue(texto.endswith("Gabarito " + respostas))
