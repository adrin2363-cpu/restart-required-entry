from pathlib import Path
import os

LINE = "Update ready. Restart now; your 40 unsaved tabs are outside my support window."


def write_or_verify(file_path: Path) -> None:
    try:
        file_path.write_text(LINE, encoding="utf-8")
    except OSError as write_error:
        try:
            if file_path.read_text(encoding="utf-8") == LINE:
                return
        except OSError:
            raise OSError(f"Unable to write or verify {file_path}") from write_error
        raise OSError(f"Unable to write or verify {file_path}") from write_error


repo_output = Path(__file__).resolve().parent / "output"
repo_output.mkdir(parents=True, exist_ok=True)
write_or_verify(repo_output / "entry.txt")
grader_dir = os.environ.get("MAKEFUN_OUTPUT_DIR") or "/output"
write_or_verify(Path(grader_dir) / "entry.txt")
print(len(LINE))
