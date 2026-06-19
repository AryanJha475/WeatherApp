import subprocess
import os

def export_notebook_to_pdf():
    notebook_path = os.path.join('notebooks', 'analysis.ipynb')
    output_dir = 'reports'
    
    if not os.path.exists(notebook_path):
        print(f"Error: {notebook_path} does not exist.")
        return False
        
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)

    print("Generating PDF report via nbconvert...")
    try:
        subprocess.run([
            'jupyter', 'nbconvert', '--to', 'pdf', notebook_path,
            '--output-dir', output_dir, '--output', 'Weather_Analytics_Report'
        ], check=True)
        print("PDF report successfully generated in reports/")
        return True
    except subprocess.CalledProcessError as e:
        print(f"Error generating PDF report: {e}")
        return False

if __name__ == "__main__":
    export_notebook_to_pdf()
