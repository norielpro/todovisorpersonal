"""Reflowed reader mode for PDF and Word documents."""

from helpers import wait_for_pdf, wait_until_done


def test_word_can_be_opened_as_a_continuous_reading_column(viewer, page):
    viewer("docx.html", "report.docx")
    page.wait_for_function(
        "() => window.vwReader && document.querySelector('.docx-wrapper')",
        timeout=25000,
    )
    wait_until_done(page)

    page.evaluate("window.vwReader.open()")
    reader = page.wait_for_selector(".vw-reader")
    text = reader.text_content()

    assert "Field Survey, Willowmere" in text
    assert "A short report" in text
    assert page.locator(".vw-reader-content").count() == 1


def test_word_reader_has_font_and_background_controls(viewer, page):
    viewer("docx.html", "report.docx")
    page.wait_for_function(
        "() => window.vwReader && document.querySelector('.docx-wrapper')",
        timeout=25000,
    )
    wait_until_done(page)
    page.evaluate("window.vwReader.open()")
    page.wait_for_selector(".vw-reader")

    before = page.locator(".vw-reader").evaluate(
        "(node) => getComputedStyle(node).fontSize"
    )
    page.get_by_role("button", name="Aumentar tamaño de letra").click()
    after = page.locator(".vw-reader").evaluate(
        "(node) => getComputedStyle(node).fontSize"
    )
    assert before != after

    page.get_by_role("button", name="Cambiar fondo de lectura").click()
    assert page.locator(".vw-reader").get_attribute("data-theme") == "sepia"


def test_pdf_text_can_be_read_without_fixed_page_width(viewer, page):
    viewer("pdf.html", "six-pages.pdf")
    wait_for_pdf(page)
    page.wait_for_function("() => window.vwReader && typeof window.vwReader.open === 'function'")

    page.evaluate("window.vwReader.open()")
    page.wait_for_function(
        "() => document.querySelector('.vw-reader-content') && "
        "document.querySelector('.vw-reader-content').textContent.includes('Alder Court')",
        timeout=30000,
    )

    assert page.locator(".vw-reader-page").count() >= 1
    assert "Página 1" in page.locator(".vw-reader-content").text_content()


def test_closing_reader_returns_to_the_original_document(viewer, page):
    viewer("docx.html", "report.docx")
    page.wait_for_function(
        "() => window.vwReader && document.querySelector('.docx-wrapper')",
        timeout=25000,
    )
    wait_until_done(page)
    page.evaluate("window.vwReader.open()")
    page.wait_for_selector(".vw-reader")
    page.get_by_role("button", name="Cerrar modo lector").click()

    assert page.locator(".vw-reader").count() == 0
    assert page.locator(".docx-wrapper").count() == 1
