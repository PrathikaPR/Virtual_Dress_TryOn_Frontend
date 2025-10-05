import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { HttpClient } from '@angular/common/http';

export interface Pant {
  id: number;
  name: string;
  imageSrc: string;
  description: string;
  showTryOn?: boolean;
}

@Component({
  selector: 'app-pant',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './pants.html',
  styleUrls: ['./pants.css'],
})
export class PantsComponent {
  screenshots: string[] = [];
  backendUrl = 'http://localhost:5000';
  showModal: boolean = false;
  isImageModalOpen: boolean = false;
  modalImageUrl: string = '';
  pants: Pant[] = [
    {
      id: 1,
      name: 'Pant 1',
      imageSrc: 'assets/pants/pant1.png',
      description: 'Classic black formal pant with sharp crease.'
    },
    {
      id: 2,
      name: 'Pant 2',
      imageSrc: 'assets/pants/pant2.png',
      description: 'Relaxed fit denim pant with a faded wash.'
    },
    {
      id: 3,
      name: 'Pant 3',
      imageSrc: 'assets/pants/pant3.png',
      description: 'Slim fit chino pant perfect for casual outings.'
    },
    {
      id: 4,
      name: 'Pant 4',
      imageSrc: 'assets/pants/pant4.png',
      description: 'Stretchable joggers with tapered leg design.'
    },
    {
      id: 5,
      name: 'Pant 5',
      imageSrc: 'assets/pants/pant5.png',
      description: 'Cargo pants with multiple utility pockets.'
    },
    {
      id: 6,
      name: 'Pant 6',
      imageSrc: 'assets/pants/pant6.png',
      description: 'Tailored wool trousers for winter wear.'
    },
    {
      id: 7,
      name: 'Pant 7',
      imageSrc: 'assets/pants/pant7.png',
      description: 'Vintage corduroy pants with wide legs.'
    },
    {
      id: 8,
      name: 'Pant 8',
      imageSrc: 'assets/pants/pant8.png',
      description: 'Linen blend pants ideal for summer days.'
    },
    {
      id: 9,
      name: 'Pant 9',
      imageSrc: 'assets/pants/pant9.png',
      description: 'Distressed denim with a modern edge.'
    },
    {
      id: 10,
      name: 'Pant 10',
      imageSrc: 'assets/pants/pant10.png',
      description: 'Classic khaki pants with comfortable fit.'
    },
    {
      id: 11,
      name: 'Pant 11',
      imageSrc: 'assets/pants/pant11.png',
      description: 'Comfortable lounge pants with soft fleece lining for cozy indoor wear.'
    },
    {
      id: 12,
      name: 'Pant 12',
      imageSrc: 'assets/pants/pant12.png',
      description: 'Tailored formal pants with sharp creases for a polished appearance.'
    },
    {
      id: 13,
      name: 'Pant 13',
      imageSrc: 'assets/pants/pant13.png',
      description: 'Trendy cropped pants perfect for warm weather and casual outings.'
    },
    {
      id: 14,
      name: 'Pant 14',
      imageSrc: 'assets/pants/pant14.png',
      description: 'Classic straight-leg chinos crafted with durable cotton twill.'
    },
    {
      id: 15,
      name: 'Pant 15',
      imageSrc: 'assets/pants/pant15.png',
      description: 'Sporty joggers with elastic cuffs and a drawstring waist for an active lifestyle.'
    },
    {
      id: 16,
      name: 'Pant 16',
      imageSrc: 'assets/pants/pant16.png',
      description: 'Elegant wide-leg pants made from breathable linen fabric.'
    },
    {
      id: 17,
      name: 'Pant 17',
      imageSrc: 'assets/pants/pant17.png',
      description: 'Stretch denim jeans with a faded wash for a vintage look.'
    },
    {
      id: 18,
      name: 'Pant 18',
      imageSrc: 'assets/pants/pant18.png',
      description: 'Relaxed cargo pants featuring multiple pockets for practicality.'
    },
    {
      id: 19,
      name: 'Pant 19',
      imageSrc: 'assets/pants/pant19.png',
      description: 'High-waisted trousers with a sleek silhouette, ideal for office wear.'
    },
    {
      id: 20,
      name: 'Pant 20',
      imageSrc: 'assets/pants/pant20.png',
      description: 'Casual slim-fit pants designed for everyday comfort and style.'
    },
  ];
  constructor(private http: HttpClient) {}

  tryOnPant(pant: Pant): void {
    this.http.post(`${this.backendUrl}/api/tryon`, { category: 'pants', imagePath: pant.imageSrc })
      .subscribe({
        next: () => {
          alert(`Try on started for: ${pant.name}. Please check your webcam window.`);
        },
        error: (err) => {
          alert(`Failed to start try on: ${err.error?.error || err.message || 'Unknown error'}`);
        }
      });
  }

  loadPantsScreenshots() {
    this.http.get<string[]>(`${this.backendUrl}/api/screenshots/pants`).subscribe(
      (files) => {
        this.screenshots = files.map(file => `${this.backendUrl}${file}`);
        console.log('Pants screenshots loaded:', this.screenshots);
      },
      (error) => {
        console.error('Failed to load pants screenshots', error);
      }
    );
  }

  openScreenshotModal() {
    this.loadPantsScreenshots();
    this.showModal = true;
  }

  closeScreenshotModal() {
    this.showModal = false;
  }
  
  deletePantScreenshot(index: number) {
    const imgUrl = this.screenshots[index];
    const fileName = imgUrl.split('/').pop();

    this.http.delete(`${this.backendUrl}/api/screenshots/pants/${fileName}`).subscribe({
      next: () => {
        this.screenshots.splice(index, 1);
      },
      error: (err) => {
        alert('Failed to delete screenshot: ' + (err?.error?.message || err.message));
      }
    });
  }

  toggleImageModal(imgUrl: string) {
  if (this.isImageModalOpen && this.modalImageUrl === imgUrl) {
    this.isImageModalOpen = false;
    this.modalImageUrl = '';
  } else {
    this.modalImageUrl = imgUrl;
    this.isImageModalOpen = true;
  }
}

closeImageModal() {
  this.isImageModalOpen = false;
  this.modalImageUrl = '';
}


}
