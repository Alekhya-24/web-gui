import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-charts',
  standalone: true,
  templateUrl: './charts.html',
  styleUrl: './charts.css'
})

export class ChartsComponent implements AfterViewInit {


    @ViewChild('barCanvas') barCanvas!: ElementRef<HTMLCanvasElement>;
    @ViewChild('lineCanvas') lineCanvas!: ElementRef<HTMLCanvasElement>;

    padding = 50;

    ngAfterViewInit() {
      this.drawBarChart();
      this.drawLineChart();
    }

    // ---------------- AXIS ----------------
    drawAxis(ctx: CanvasRenderingContext2D, width: number, height: number) {
      ctx.beginPath();
      ctx.moveTo(this.padding, this.padding);
      ctx.lineTo(this.padding, height - this.padding);
      ctx.lineTo(width - this.padding, height - this.padding);
      ctx.stroke();
    }

    // ---------------- GRID + Y VALUES ----------------
    drawGrid(ctx: CanvasRenderingContext2D, width: number, height: number, maxValue: number) {
      ctx.strokeStyle = '#eee';
      ctx.fillStyle = '#000';
      ctx.font = '12px Arial';

      const steps = 5;
      const chartHeight = height - 2 * this.padding;

      for (let i = 0; i <= steps; i++) {
        const y = this.padding + i * (chartHeight / steps);
        const value = Math.round(maxValue - (i * maxValue / steps));

        ctx.beginPath();
        ctx.moveTo(this.padding, y);
        ctx.lineTo(width - this.padding, y);
        ctx.stroke();

        ctx.fillText(value.toString(), 10, y + 4);
      }

      ctx.strokeStyle = '#000';
    }

    // ---------------- BAR CHART (MULTIPLE DATASETS) ----------------
    drawBarChart() {
      const canvas = this.barCanvas.nativeElement;
      const ctx = canvas.getContext('2d')!;
      const width = canvas.width;
      const height = canvas.height;

      const datasets = [
        { label: 'Sales', data: [20, 60, 40, 80, 100], color: 'green' },
        { label: 'Revenue', data: [30, 40, 60, 50, 90], color: 'blue' }
      ];

      const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May'];
      const maxValue = 120;

      this.drawGrid(ctx, width, height, maxValue);
      this.drawAxis(ctx, width, height);

      const chartHeight = height - 2 * this.padding;
      const chartWidth = width - 2 * this.padding;

      const groupWidth = chartWidth / labels.length;
      const barWidth = groupWidth / datasets.length - 10;

      labels.forEach((label, i) => {
        datasets.forEach((dataset, j) => {

          const value = dataset.data[i];
          const barHeight = (value / maxValue) * chartHeight;

          const x = this.padding + i * groupWidth + j * (barWidth + 5);
          const y = height - this.padding - barHeight;

          ctx.fillStyle = dataset.color;
          ctx.fillRect(x, y, barWidth, barHeight);
        });

        // X label
        ctx.fillStyle = '#000';
        ctx.fillText(label, this.padding + i * groupWidth + 10, height - this.padding + 20);
      });
    }

    // ---------------- LINE CHART (CONNECTED + MULTIPLE DATASETS) ----------------
    drawLineChart() {
      const canvas = this.lineCanvas.nativeElement;
      const ctx = canvas.getContext('2d')!;
      const width = canvas.width;
      const height = canvas.height;

      const datasets = [
        { label: 'Users', data: [20, 60, 40, 80, 100, 70], color: 'green' },
        { label: 'Visitors', data: [30, 50, 70, 60, 90, 110], color: 'orange' }
      ];

      const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const maxValue = 120;

      this.drawGrid(ctx, width, height, maxValue);
      this.drawAxis(ctx, width, height);

      const chartHeight = height - 2 * this.padding;
      const chartWidth = width - 2 * this.padding;

      datasets.forEach(dataset => {

        // 1️⃣ Draw Line
        ctx.beginPath();
        ctx.strokeStyle = dataset.color;
        ctx.lineWidth = 2;

        dataset.data.forEach((value, i) => {
          const x = this.padding + (i * chartWidth) / (labels.length - 1);
          const y = height - this.padding - (value / maxValue) * chartHeight;

          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });

        ctx.stroke();

        // 2️⃣ Draw Points AFTER stroke
        dataset.data.forEach((value, i) => {
          const x = this.padding + (i * chartWidth) / (labels.length - 1);
          const y = height - this.padding - (value / maxValue) * chartHeight;

          ctx.fillStyle = dataset.color;
          ctx.beginPath();
          ctx.arc(x, y, 4, 0, Math.PI * 2);
          ctx.fill();
        });
      });

      // X Labels
      labels.forEach((label, i) => {
        const x = this.padding + (i * chartWidth) / (labels.length - 1);
        ctx.fillStyle = '#000';
        ctx.fillText(label, x - 10, height - this.padding + 20);
      });
    }
  }
